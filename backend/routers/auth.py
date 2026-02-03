from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from .. import database, models, schemas

router = APIRouter(
    prefix="/auth",
    tags=["auth"]
)

@router.post("/login", response_model=schemas.User)
def login(request: schemas.LoginRequest, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.abha_id == request.abha_id).first()
    if not user:
        # For prototype, auto-create user if not found
        user = models.User(abha_id=request.abha_id, name="Test User", blood_type="O+", emergency_contact="9999999999")
        db.add(user)
        db.commit()
        db.refresh(user)
    return user
