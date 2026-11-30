
from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
)

from app.database import Base


class Job(Base):
    """
    Stores work completed or reported by a KAAM worker.

    Customer verification is tracked through the job status.
    """

    __tablename__ = "jobs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(
        String(30),
        unique=True,
        index=True
    )

    worker_id = Column(
        Integer,
        ForeignKey("workers.id")
    )

    job_type = Column(
        String(150),
        nullable=False
    )

    description = Column(
        String(1500)
    )

    location = Column(
        String(250)
    )

    completed_on = Column(
        String(30)
    )

    customer_phone = Column(
        String(30)
    )

    payment_agreed = Column(
        Float,
        default=0
    )

    payment_received = Column(
        Float,
        default=0
    )

    status = Column(
        String(50),
        default="awaiting_customer_verification"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return (
            f"<Job(id={self.id}, "
            f"job_id='{self.job_id}', "
            f"job_type='{self.job_type}', "
            f"status='{self.status}')>"
        )
