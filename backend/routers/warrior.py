from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from .. import database, models, schemas

router = APIRouter(
    prefix="/warrior",
    tags=["warrior"]
)

@router.post("/toggle", response_model=schemas.Warrior)
def toggle_status(request: schemas.WarriorToggleRequest, db: Session = Depends(database.get_db)):
    warrior = db.query(models.Warrior).filter(models.Warrior.id == request.warrior_id).first()
    if not warrior:
        raise HTTPException(status_code=404, detail="Warrior not found")
    
    warrior.is_active = request.is_active
    db.commit()
    db.refresh(warrior)
    return warrior

@router.post("/register", response_model=schemas.Warrior)
def register_warrior(request: schemas.WarriorCreate, db: Session = Depends(database.get_db)):
    # Check if user exists
    user = db.query(models.User).filter(models.User.id == request.user_id).first()
    if not user:
         raise HTTPException(status_code=404, detail="User not found")
         
    # Check if already a warrior
    existing_warrior = db.query(models.Warrior).filter(models.Warrior.user_id == request.user_id).first()
    if existing_warrior:
        return existing_warrior

    new_warrior = models.Warrior(
        user_id=request.user_id,
        transport_type=request.transport_type,
        is_verified=True, # Auto verify for prototype
        is_active=False
    )
    db.add(new_warrior)
    db.commit()
    db.refresh(new_warrior)
    return new_warrior

@router.get("/{user_id}", response_model=schemas.Warrior)
def get_warrior_by_user(user_id: int, db: Session = Depends(database.get_db)):
    warrior = db.query(models.Warrior).filter(models.Warrior.user_id == user_id).first()
    if not warrior:
        raise HTTPException(status_code=404, detail="Warrior not found")
    return warrior
