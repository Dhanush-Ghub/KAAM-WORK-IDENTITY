
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ReviewCreate(BaseModel):
    """Information submitted by a customer as a job review."""

    rating: int = Field(
        ...,
        ge=1,
        le=5,
        description="Customer rating between 1 and 5"
    )

    feedback: Optional[str] = Field(
        default=None,
        max_length=1000
    )


class ReviewResponse(BaseModel):
    """Review information returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    job_id: int
    rating: int
    feedback: Optional[str] = None
    created_at: Optional[datetime] = None
