
from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
)

from app.database import Base


class Verification(Base):
    """
    Stores customer verification requests for reported jobs.

    A verification link has a unique token and an expiry time.
    """

    __tablename__ = "verifications"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(
        Integer,
        ForeignKey("jobs.id")
    )

    token = Column(
        String(80),
        unique=True,
        index=True
    )

    status = Column(
        String(40),
        default="pending"
    )

    channel = Column(
        String(30),
        default="demo_link"
    )

    expires_at = Column(
        DateTime
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return (
            f"<Verification(id={self.id}, "
            f"job_id={self.job_id}, "
            f"status='{self.status}')>"
        )
