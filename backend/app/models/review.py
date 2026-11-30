
from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
)

from app.database import Base


class Review(Base):
    """
    Stores customer feedback for a completed, customer-confirmed job.

    Each job can receive only one review.
    """

    __tablename__ = "reviews"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(
        Integer,
        ForeignKey("jobs.id"),
        unique=True
    )

    rating = Column(
        Integer,
        nullable=False
    )

    feedback = Column(
        String(1000)
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return (
            f"<Review(id={self.id}, "
            f"job_id={self.job_id}, "
            f"rating={self.rating})>"
        )
