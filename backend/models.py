from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Enum
from datetime import datetime
import enum

from backend.database import Base


class DisasterType(str, enum.Enum):
    """Disaster type enumeration"""
    EARTHQUAKE = "earthquake"
    FLOOD = "flood"
    HURRICANE = "hurricane"
    WILDFIRE = "wildfire"
    TORNADO = "tornado"
    TSUNAMI = "tsunami"
    VOLCANIC = "volcanic"
    DROUGHT = "drought"
    LANDSLIDE = "landslide"
    OTHER = "other"


class DisasterSeverity(str, enum.Enum):
    """Disaster severity levels"""
    LOW = "low"
    MODERATE = "moderate"
    HIGH = "high"
    CRITICAL = "critical"


class DisasterStatus(str, enum.Enum):
    """Disaster status"""
    PREDICTED = "predicted"
    ACTIVE = "active"
    CONTAINED = "contained"
    RESOLVED = "resolved"


class Disaster(Base):
    """Disaster model for tracking disaster events"""
    __tablename__ = "disasters"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    disaster_type = Column(Enum(DisasterType), nullable=False)
    severity = Column(Enum(DisasterSeverity), nullable=False)
    status = Column(Enum(DisasterStatus), default=DisasterStatus.PREDICTED)
    
    # Location information
    location = Column(String(500), nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    # Description and details
    description = Column(Text, nullable=True)
    affected_population = Column(Integer, default=0)
    estimated_damage = Column(Float, default=0.0)
    
    # Timestamps
    predicted_at = Column(DateTime, nullable=True)
    started_at = Column(DateTime, nullable=True)
    resolved_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Disaster(id={self.id}, name='{self.name}', type='{self.disaster_type}', severity='{self.severity}')>"
