
from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field


class VerificationCreate(BaseModel):
    """Information required to create a verification request."""

    job_id: str = Field(
        ...,
        min_length=5,
        max_length=30
    )

    channel: str = Field(
        default="demo_link",
        max_length=30
    )


class VerificationResponse(BaseModel):
    """Information returned for a verification request."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    job_id: int
    token: str
    status: str
    channel: str
    expires_at: Optional[datetime] = None
    created_at: Optional[datetime] = None


class CustomerVerificationSubmit(BaseModel):
    """Customer's response to a job verification request."""

    otp: str = Field(
        ...,
        min_length=4,
        max_length=8
    )

    decision: Literal["confirm", "reject"]


class CustomerVerificationResult(BaseModel):
    """Result returned after a customer responds."""

    message: str
    job_status: str
