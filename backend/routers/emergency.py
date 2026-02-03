from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from .. import database, models, schemas, socket_manager

router = APIRouter(
    prefix="/emergency",
    tags=["emergency"]
)

@router.post("/create", response_model=schemas.EmergencySession)
async def create_emergency(request: schemas.EmergencySessionCreate, db: Session = Depends(database.get_db)):
    # 1. Create DB Entry
    new_session = models.EmergencySession(
        patient_id=request.patient_id,
        type=request.type,
        location_lat=request.location_lat,
        location_long=request.location_long,
        status="Active"
    )
    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    # 2. Broadcast SOS via WebSocket
    # We broadcast to all connected warriors or specific ones logic
    await socket_manager.broadcast_sos_to_warriors({
        "session_id": new_session.id,
        "type": new_session.type,
        "lat": new_session.location_lat,
        "long": new_session.location_long,
        "patient_id": new_session.patient_id
    })

    return new_session
