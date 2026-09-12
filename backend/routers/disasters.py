from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import logging

from backend.database import get_db
from backend.models import Disaster
from backend.schemas import DisasterCreate, DisasterUpdate, DisasterResponse

logger = logging.getLogger(__name__)

router = APIRouter()


@router.post("/", response_model=DisasterResponse, status_code=status.HTTP_201_CREATED)
def create_disaster(disaster: DisasterCreate, db: Session = Depends(get_db)):
    """Create a new disaster record"""
    try:
        db_disaster = Disaster(**disaster.model_dump())
        db.add(db_disaster)
        db.commit()
        db.refresh(db_disaster)
        logger.info(f"Created disaster: {db_disaster.id} - {db_disaster.name}")
        return db_disaster
    except Exception as e:
        logger.error(f"Error creating disaster: {str(e)}")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create disaster record"
        )


@router.get("/", response_model=List[DisasterResponse])
def list_disasters(
    skip: int = 0,
    limit: int = 100,
    disaster_type: str = None,
    severity: str = None,
    status_filter: str = None,
    db: Session = Depends(get_db)
):
    """List all disasters with optional filtering"""
    try:
        query = db.query(Disaster)
        
        if disaster_type:
            query = query.filter(Disaster.disaster_type == disaster_type)
        if severity:
            query = query.filter(Disaster.severity == severity)
        if status_filter:
            query = query.filter(Disaster.status == status_filter)
        
        disasters = query.offset(skip).limit(limit).all()
        return disasters
    except Exception as e:
        logger.error(f"Error listing disasters: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve disasters"
        )


@router.get("/{disaster_id}", response_model=DisasterResponse)
def get_disaster(disaster_id: int, db: Session = Depends(get_db)):
    """Get a specific disaster by ID"""
    disaster = db.query(Disaster).filter(Disaster.id == disaster_id).first()
    if not disaster:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Disaster with id {disaster_id} not found"
        )
    return disaster


@router.put("/{disaster_id}", response_model=DisasterResponse)
def update_disaster(
    disaster_id: int,
    disaster_update: DisasterUpdate,
    db: Session = Depends(get_db)
):
    """Update a disaster record"""
    db_disaster = db.query(Disaster).filter(Disaster.id == disaster_id).first()
    if not db_disaster:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Disaster with id {disaster_id} not found"
        )
    
    try:
        update_data = disaster_update.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_disaster, field, value)
        
        db.commit()
        db.refresh(db_disaster)
        logger.info(f"Updated disaster: {db_disaster.id} - {db_disaster.name}")
        return db_disaster
    except Exception as e:
        logger.error(f"Error updating disaster: {str(e)}")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update disaster record"
        )


@router.delete("/{disaster_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_disaster(disaster_id: int, db: Session = Depends(get_db)):
    """Delete a disaster record"""
    db_disaster = db.query(Disaster).filter(Disaster.id == disaster_id).first()
    if not db_disaster:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Disaster with id {disaster_id} not found"
        )
    
    try:
        db.delete(db_disaster)
        db.commit()
        logger.info(f"Deleted disaster: {disaster_id}")
    except Exception as e:
        logger.error(f"Error deleting disaster: {str(e)}")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete disaster record"
        )
