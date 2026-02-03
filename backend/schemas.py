from pydantic import BaseModel
from typing import Optional, Dict, Any

class UserBase(BaseModel):
    abha_id: str
    name: Optional[str] = None
    blood_type: Optional[str] = None
    emergency_contact: Optional[str] = None

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    medical_history: Dict[str, Any] = {}

    class Config:
        from_attributes = True

class WarriorBase(BaseModel):
    transport_type: str

class WarriorCreate(WarriorBase):
    user_id: int

class Warrior(WarriorBase):
    id: int
    is_verified: bool
    is_active: bool
    lives_saved: int

    class Config:
        from_attributes = True

class EmergencySessionBase(BaseModel):
    patient_id: int
    type: str # Accident, Heart Attack, etc.
    location_lat: float
    location_long: float

class EmergencySessionCreate(EmergencySessionBase):
    pass

class EmergencySession(EmergencySessionBase):
    id: int
    warrior_id: Optional[int] = None
    status: str

    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    abha_id: str

class WarriorToggleRequest(BaseModel):
    warrior_id: int
    is_active: bool

class LocationUpdate(BaseModel):
    session_id: int
    role: str # "warrior" or "patient"
    lat: float
    long: float
