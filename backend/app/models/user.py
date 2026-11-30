
from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Integer, String

from app.database import Base


class User(Base):
    """
    Stores the basic account information for KAAM users.

    A user can have a worker account or another supported role.
    Mobile verification is tracked separately from identity verification.
    """

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    phone = Column(
        String(20),
        unique=True,
        nullable=False,
        index=True
    )

    role = Column(
        String(20),
        default="worker",
        nullable=False
    )

    mobile_verified = Column(
        Boolean,
        default=False,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    def __repr__(self):
        return (
            f"<User(id={self.id}, "
            f"phone='{self.phone}', "
            f"role='{self.role}')>"
        )

