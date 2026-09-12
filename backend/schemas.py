from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from backend.models import DisasterType, DisasterSeverity, DisasterStatus


class DisasterBase(BaseModel):
    """Base schema for disaster"""
    name: str = Field(..., min_length=1, max_length=255)
    disaster_type: DisasterType
    severity: DisasterSeverity
    location: str = Field(..., min_length=1, max_length=500)
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    description: Optional[str] = None
    affected_population: int = Field(default=0, ge=0)
    estimated_damage: float = Field(default=0.0, ge=0.0)


class DisasterCreate(DisasterBase):
    """Schema for creating a disaster"""
    status: DisasterStatus = DisasterStatus.PREDICTED
    predicted_at: Optional[datetime] = None
    started_at: Optional[datetime] = None


class DisasterUpdate(BaseModel):
    """Schema for updating a disaster"""
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    disaster_type: Optional[DisasterType] = None
    severity: Optional[DisasterSeverity] = None
    status: Optional[DisasterStatus] = None
    location: Optional[str] = Field(None, min_length=1, max_length=500)
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    description: Optional[str] = None
    affected_population: Optional[int] = Field(None, ge=0)
    estimated_damage: Optional[float] = Field(None, ge=0.0)
    predicted_at: Optional[datetime] = None
    started_at: Optional[datetime] = None
    resolved_at: Optional[datetime] = None


class DisasterResponse(DisasterBase):
    """Schema for disaster response"""
    id: int
    status: DisasterStatus
    predicted_at: Optional[datetime] = None
    started_at: Optional[datetime] = None
    resolved_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
