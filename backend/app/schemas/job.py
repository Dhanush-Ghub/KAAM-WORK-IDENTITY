
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class JobCreate(BaseModel):
    """Information submitted when a worker records a job."""

    kaam_id: str = Field(
        ...,
        min_length=5,
        max_length=30
    )

    job_type: str = Field(
        ...,
        min_length=2,
        max_length=150
    )

    description: Optional[str] = Field(
        default=None,
        max_length=1500
    )

    location: Optional[str] = Field(
        default=None,
        max_length=250
    )

    completed_on: Optional[str] = None

    customer_phone: Optional[str] = Field(
        default=None,
        max_length=30
    )

    payment_agreed: float = Field(
        default=0,
        ge=0
    )

    payment_received: float = Field(
        default=0,
        ge=0
    )


class JobResponse(BaseModel):
    """Job information returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    job_id: str
    worker_id: int

    job_type: str
    description: Optional[str] = None
    location: Optional[str] = None
    completed_on: Optional[str] = None

    payment_agreed: float = 0
    payment_received: float = 0

    status: str
    created_at: Optional[datetime] = None


class PublicJobResponse(BaseModel):
    """Limited job information suitable for public display."""

    job_id: str
    job_type: str
    description: Optional[str] = None
    location: Optional[str] = None
    completed_on: Optional[str] = None
    status: str
