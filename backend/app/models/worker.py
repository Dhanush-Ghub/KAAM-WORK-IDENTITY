
from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    JSON,
    String,
)

from app.database import Base


class Worker(Base):
    """
    Stores a worker's professional identity and profile information.

    Each worker is linked to one KAAM user account.
    """

    __tablename__ = "workers"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True,
        nullable=False
    )

    kaam_id = Column(
        String(30),
        unique=True,
        index=True,
        nullable=False
    )

    full_name = Column(
        String(120),
        nullable=False
    )

    profession = Column(
        String(100),
        nullable=False
    )

    skills = Column(
        JSON,
        default=list
    )

    experience_years = Column(
        String(30)
    )

    state = Column(
        String(100)
    )

    city = Column(
        String(100)
    )

    locality = Column(
        String(150)
    )

    preferred_working_areas = Column(
        String(300)
    )

    introduction = Column(
        String(1000)
    )

    profile_photo = Column(
        String(500)
    )

    identity_status = Column(
        String(30),
        default="not_verified"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return (
            f"<Worker(id={self.id}, "
            f"kaam_id='{self.kaam_id}', "
            f"full_name='{self.full_name}')>"
        )
