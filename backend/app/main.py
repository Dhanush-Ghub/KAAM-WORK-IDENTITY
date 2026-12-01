
import os 

import secrets
from datetime import datetime, timedelta

from fastapi import FastAPI, HTTPException, Depends, Body
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.database import Base, engine, get_db
from app.models import User, Worker, Job, Verification, Review

# Create all registered database tables
Base.metadata.create_all(bind=engine)


# --------------------------------------------------
# APPLICATION AND CORS
# --------------------------------------------------

app = FastAPI(
    title="KAAM API",
    description="Voice-first professional identity and work history platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Demo-only OTP state. Use a persistent, secure OTP system in production.
otp_store = {}
verified_phones = set()
DEMO_OTP = "123456"


def generate_kaam_id():
    return "KAAM-" + secrets.token_hex(4).upper()


def generate_job_id():
    return "JOB-" + secrets.token_hex(4).upper()


# --------------------------------------------------
# BASIC HEALTH ENDPOINTS
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to KAAM API",
        "status": "running"
    }


@app.get("/api/health")
def health():
    return {"status": "healthy", "application": "KAAM"}


# --------------------------------------------------
# OTP AUTHENTICATION
# --------------------------------------------------

@app.post("/api/auth/otp/request")
def request_otp(payload: dict = Body(...)):
    phone = str(payload.get("phone", "")).strip()

    if not phone:
        raise HTTPException(400, "Mobile number is required")

    otp_store[phone] = {
        "otp": DEMO_OTP,
        "expires": datetime.utcnow() + timedelta(minutes=5)
    }

    return {
        "message": "Demo OTP generated",
        "demo_otp": DEMO_OTP,
        "expires_in_seconds": 300
    }


@app.post("/api/auth/otp/verify")
def verify_otp(payload: dict = Body(...)):
    phone = str(payload.get("phone", "")).strip()
    otp = str(payload.get("otp", "")).strip()

    record = otp_store.get(phone)

    if not record:
        raise HTTPException(400, "Request an OTP first")

    if datetime.utcnow() > record["expires"]:
        otp_store.pop(phone, None)
        raise HTTPException(400, "OTP expired")

    if otp != record["otp"]:
        raise HTTPException(400, "Invalid OTP")

    verified_phones.add(phone)
    otp_store.pop(phone, None)

    return {
        "verified": True,
        "message": "Mobile number verified successfully"
    }


# --------------------------------------------------
# WORKER REGISTRATION
# --------------------------------------------------

@app.post("/api/workers/register")
def register_worker(
    payload: dict = Body(...),
    db: Session = Depends(get_db)
):
    name = str(
        payload.get("full_name") or payload.get("name") or ""
    ).strip()

    phone = str(
        payload.get("mobile_number") or payload.get("phone") or ""
    ).strip()

    profession = str(payload.get("profession") or "").strip()

    if not name or not phone or not profession:
        raise HTTPException(
            400,
            "Full name, mobile number and profession are required"
        )

    skills = payload.get("skills") or []
    if isinstance(skills, str):
        skills = [s.strip() for s in skills.split(",") if s.strip()]

    user = db.query(User).filter(User.phone == phone).first()

    if user is None:
        user = User(
            phone=phone,
            role="worker",
            mobile_verified=phone in verified_phones
        )
        db.add(user)
        db.flush()
    else:
        user.mobile_verified = user.mobile_verified or (
            phone in verified_phones
        )

    existing = db.query(Worker).filter(
        Worker.user_id == user.id
    ).first()

    if existing:
        raise HTTPException(
            409,
            "A worker profile already exists for this mobile number"
        )

    worker = Worker(
        user_id=user.id,
        kaam_id=generate_kaam_id(),
        full_name=name,
        profession=profession,
        skills=skills,
        experience_years=str(
            payload.get("experience_years")
            or payload.get("experience")
            or ""
        ),
        state=payload.get("state"),
        city=payload.get("city"),
        locality=payload.get("locality") or payload.get("area"),
        preferred_working_areas=payload.get("preferred_working_areas"),
        introduction=(
            payload.get("introduction")
            or payload.get("description")
        ),
        profile_photo=payload.get("profile_photo")
    )

    db.add(worker)
    db.commit()
    db.refresh(worker)

    return {
        "message": "Worker registered successfully",
        "kaam_id": worker.kaam_id,
        "worker": {
            "full_name": worker.full_name,
            "phone": user.phone,
            "profession": worker.profession,
            "skills": worker.skills,
            "experience_years": worker.experience_years,
            "city": worker.city,
            "locality": worker.locality,
            "mobile_verified": user.mobile_verified,
            "identity_status": worker.identity_status
        }
    }


@app.get("/api/workers/me")
def get_my_profile(
    phone: str,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.phone == phone).first()

    if not user:
        raise HTTPException(404, "Worker account not found")

    worker = db.query(Worker).filter(
        Worker.user_id == user.id
    ).first()

    if not worker:
        raise HTTPException(404, "Worker profile not found")

    return {
        "kaam_id": worker.kaam_id,
        "full_name": worker.full_name,
        "phone": user.phone,
        "profession": worker.profession,
        "skills": worker.skills,
        "experience_years": worker.experience_years,
        "state": worker.state,
        "city": worker.city,
        "locality": worker.locality,
        "introduction": worker.introduction,
        "mobile_verified": user.mobile_verified,
        "identity_status": worker.identity_status
    }


# --------------------------------------------------
# PUBLIC WORKER SEARCH
# --------------------------------------------------

@app.get("/api/customers/workers")
def search_workers(
    profession: str = "",
    city: str = "",
    db: Session = Depends(get_db)
):
    query = db.query(Worker)

    if profession:
        query = query.filter(
            Worker.profession.ilike(f"%{profession}%")
        )

    if city:
        query = query.filter(Worker.city.ilike(f"%{city}%"))

    workers = query.limit(50).all()

    return [
        {
            "kaam_id": w.kaam_id,
            "full_name": w.full_name,
            "profession": w.profession,
            "skills": w.skills,
            "experience_years": w.experience_years,
            "city": w.city,
            "locality": w.locality,
            "identity_status": w.identity_status
        }
        for w in workers
    ]


@app.get("/api/public/workers/{kaam_id}")
def public_worker_profile(
    kaam_id: str,
    db: Session = Depends(get_db)
):
    worker = db.query(Worker).filter(
        Worker.kaam_id == kaam_id
    ).first()

    if not worker:
        raise HTTPException(404, "Worker not found")

    jobs = db.query(Job).filter(
        Job.worker_id == worker.id,
        Job.status == "customer_confirmed"
    ).all()

    return {
        "kaam_id": worker.kaam_id,
        "full_name": worker.full_name,
        "profession": worker.profession,
        "skills": worker.skills,
        "experience_years": worker.experience_years,
        "city": worker.city,
        "locality": worker.locality,
        "identity_status": worker.identity_status,
        "confirmed_jobs": len(jobs)
    }


# --------------------------------------------------
# JOB MANAGEMENT
# --------------------------------------------------

@app.post("/api/jobs")
def create_job(
    payload: dict = Body(...),
    db: Session = Depends(get_db)
):
    kaam_id = payload.get("kaam_id")
    worker = db.query(Worker).filter(
        Worker.kaam_id == kaam_id
    ).first()

    if not worker:
        raise HTTPException(404, "Worker not found")

    job_type = str(payload.get("job_type") or "").strip()

    if not job_type:
        raise HTTPException(400, "Job type is required")

    job = Job(
        job_id=generate_job_id(),
        worker_id=worker.id,
        job_type=job_type,
        description=payload.get("description"),
        location=payload.get("location"),
        completed_on=payload.get("completed_on"),
        customer_phone=payload.get("customer_phone"),
        payment_agreed=float(payload.get("payment_agreed") or 0),
        payment_received=float(payload.get("payment_received") or 0)
    )

    db.add(job)
    db.commit()
    db.refresh(job)

    return {
        "message": "Job recorded successfully",
        "job_id": job.job_id,
        "status": job.status
    }


@app.get("/api/jobs/me")
def get_my_jobs(
    kaam_id: str,
    db: Session = Depends(get_db)
):
    worker = db.query(Worker).filter(
        Worker.kaam_id == kaam_id
    ).first()

    if not worker:
        raise HTTPException(404, "Worker not found")

    jobs = db.query(Job).filter(
        Job.worker_id == worker.id
    ).order_by(Job.created_at.desc()).all()

    return [
        {
            "job_id": j.job_id,
            "job_type": j.job_type,
            "description": j.description,
            "location": j.location,
            "completed_on": j.completed_on,
            "payment_agreed": j.payment_agreed,
            "payment_received": j.payment_received,
            "status": j.status
        }
        for j in jobs
    ]


# --------------------------------------------------
# CUSTOMER JOB VERIFICATION
# --------------------------------------------------

@app.post("/api/jobs/{job_id}/verification/initiate")
def initiate_verification(
    job_id: str,
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.job_id == job_id).first()

    if not job:
        raise HTTPException(404, "Job not found")

    token = secrets.token_urlsafe(24)

    verification = Verification(
        job_id=job.id,
        token=token,
        expires_at=datetime.utcnow() + timedelta(days=7)
    )

    db.add(verification)
    db.commit()

    return {
        "message": "Demo verification link created",
        "token": token,
        "demo_otp": DEMO_OTP
    }


@app.post("/api/customer-verifications/{token}/respond")
def customer_verification_response(
    token: str,
    payload: dict = Body(...),
    db: Session = Depends(get_db)
):
    verification = db.query(Verification).filter(
        Verification.token == token
    ).first()

    if not verification:
        raise HTTPException(404, "Verification link not found")

    if datetime.utcnow() > verification.expires_at:
        raise HTTPException(400, "Verification link expired")

    if verification.status != "pending":
        raise HTTPException(409, "Verification already completed")

    if str(payload.get("otp", "")) != DEMO_OTP:
        raise HTTPException(400, "Invalid demo OTP")

    decision = payload.get("decision")

    if decision not in ["confirm", "reject"]:
        raise HTTPException(400, "Decision must be confirm or reject")

    job = db.query(Job).filter(
        Job.id == verification.job_id
    ).first()

    if decision == "confirm":
        job.status = "customer_confirmed"
        verification.status = "confirmed"
    else:
        job.status = "verification_rejected"
        verification.status = "rejected"

    db.commit()

    return {
        "message": "Customer response recorded",
        "job_status": job.status
    }


# --------------------------------------------------
# CUSTOMER REVIEWS
# --------------------------------------------------

@app.post("/api/jobs/{job_id}/review")
def add_review(
    job_id: str,
    payload: dict = Body(...),
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.job_id == job_id).first()

    if not job:
        raise HTTPException(404, "Job not found")

    if job.status != "customer_confirmed":
        raise HTTPException(
            400,
            "Only customer-confirmed jobs can be reviewed"
        )

    rating = int(payload.get("rating", 0))

    if rating < 1 or rating > 5:
        raise HTTPException(400, "Rating must be between 1 and 5")

    if db.query(Review).filter(Review.job_id == job.id).first():
        raise HTTPException(409, "Review already submitted")

    review = Review(
        job_id=job.id,
        rating=rating,
        feedback=payload.get("feedback")
    )

    db.add(review)
    db.commit()

    return {"message": "Review saved successfully"}


# --------------------------------------------------
# CREDIBILITY SCORE
# --------------------------------------------------

@app.get("/api/workers/me/credibility")
def get_credibility(
    kaam_id: str,
    db: Session = Depends(get_db)
):
    worker = db.query(Worker).filter(
        Worker.kaam_id == kaam_id
    ).first()

    if not worker:
        raise HTTPException(404, "Worker not found")

    jobs = db.query(Job).filter(
        Job.worker_id == worker.id
    ).all()

    confirmed = [
        j for j in jobs if j.status == "customer_confirmed"
    ]

    reviews = db.query(Review).join(
        Job, Review.job_id == Job.id
    ).filter(
        Job.worker_id == worker.id,
        Job.status == "customer_confirmed",
        Review.rating >= 1,
        Review.rating <= 5
    ).all()

    if not confirmed:
        return {
            "kaam_id": kaam_id,
            "score": None,
            "message": "Not enough verified work history yet",
            "confirmed_jobs": 0,
            "total_reported_jobs": len(jobs),
            "average_rating": None,
            "review_count": 0,
            "unique_customers": 0
        }

    unique_customers = len({
        j.customer_phone for j in confirmed if j.customer_phone
    })

    average_rating = (
        sum(r.rating for r in reviews) / len(reviews)
        if reviews else None
    )

    # Provisional demo score; refine and validate before production.
    job_points = min(len(confirmed) / 10, 1) * 50
    customer_points = min(unique_customers / 5, 1) * 20
    rating_points = (
        (average_rating / 5) * 30 * len(reviews) / (len(reviews) + 5)
        if average_rating is not None else 0
    )

    score = min(100, round(job_points + customer_points + rating_points))

    return {
        "kaam_id": kaam_id,
        "score": score,
        "confirmed_jobs": len(confirmed),
        "total_reported_jobs": len(jobs),
        "unique_customers": unique_customers,
        "average_rating": round(average_rating, 1)
        if average_rating else None,
        "review_count": len(reviews),
        "score_breakdown": {
            "job_points": round(job_points, 2),
            "customer_points": round(customer_points, 2),
            "rating_points": round(rating_points, 2)
        },
        "message": "Provisional demo credibility score"
    }


# --------------------------------------------------
# AI VOICE TRANSCRIPT ENDPOINT
# --------------------------------------------------

from app.ai.voice import extract_voice_data


@app.post("/api/voice/extract")
def extract_voice_information(
    payload: dict = Body(...)
):
    transcript = str(
        payload.get("transcript") or ""
    ).strip()

    flow = payload.get("flow", "registration")
    language = payload.get("language", "en-IN")

    if not transcript:
        raise HTTPException(
            status_code=400,
            detail="Transcript is required"
        )

    if len(transcript) > 4000:
        raise HTTPException(
            status_code=400,
            detail="Transcript is too long"
        )

    if flow not in (
        "registration",
        "job",
        "customer",
        "navigation"
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid voice workflow"
        )

    return extract_voice_data(
        transcript=transcript,
        flow=flow,
        language=language
    )