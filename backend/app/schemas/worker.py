
from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field


class WorkerBase(BaseModel):
    """Common professional information for a worker."""

    full_name: str = Field(
        ...,
        min_length=2,
        max_length=120
    )

    profession: str = Field(
        ...,
        min_length=2,
        max_length=100
    )

    skills: List[str] = Field(default_factory=list)

    experience_years: Optional[str] = None

    state: Optional[str] = None
    city: Optional[str] = None
    locality: Optional[str] = None

    preferred_working_areas: Optional[str] = None

    introduction: Optional[str] = Field(
        default=None,
        max_length=1000
    )


class WorkerCreate(WorkerBase):
    """Information required to register a worker."""

    mobile_number: str = Field(
        ...,
        min_length=10,
        max_length=20
    )

    consent: bool = Field(
        ...,
        description="Worker's consent to create a KAAM profile"
    )


class WorkerResponse(WorkerBase):
    """Worker profile information returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    kaam_id: str

    identity_status: str = "not_verified"

    created_at: Optional[datetime] = None


class PublicWorkerResponse(BaseModel):
    """Public professional information visible to customers."""

    kaam_id: str
    full_name: str
    profession: str

    skills: List[str] = Field(default_factory=list)

    experience_years: Optional[str] = None
    city: Optional[str] = None
    locality: Optional[str] = None

    identity_status: str = "not_verified"
    confirmed_jobs: int = 0
