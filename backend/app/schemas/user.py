
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class UserBase(BaseModel):
    """Common user information."""

    phone: str = Field(
        ...,
        min_length=10,
        max_length=20,
        description="User's mobile number"
    )

    role: str = Field(
        default="worker",
        max_length=20
    )


class UserCreate(UserBase):
    """Data required when creating a user account."""

    pass


class UserResponse(UserBase):
    """User information returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    mobile_verified: bool
    created_at: Optional[datetime] = None
