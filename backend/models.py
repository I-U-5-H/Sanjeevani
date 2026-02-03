from sqlalchemy import Column, Integer, String, Boolean, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    abha_id = Column(String, unique=True, index=True)
    name = Column(String)
    medical_history = Column(JSON, default={})
    blood_type = Column(String)
    emergency_contact = Column(String)

    warrior_profile = relationship("Warrior", back_populates="user", uselist=False)
    emergency_sessions = relationship("EmergencySession", back_populates="patient", foreign_keys="EmergencySession.patient_id")


class Warrior(Base):
    __tablename__ = "warriors"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    is_verified = Column(Boolean, default=False)
    is_active = Column(Boolean, default=False)
    transport_type = Column(String)  # e.g., "Bike", "Car"
    lives_saved = Column(Integer, default=0)

    user = relationship("User", back_populates="warrior_profile")
    emergency_sessions = relationship("EmergencySession", back_populates="warrior", foreign_keys="EmergencySession.warrior_id")


class EmergencySession(Base):
    __tablename__ = "emergency_sessions"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("users.id"))
    warrior_id = Column(Integer, ForeignKey("warriors.id"), nullable=True)
    type = Column(String)  # Accident, Heart Attack, etc.
    status = Column(String, default="Pending")  # Pending, Active, Resolved
    location_lat = Column(Float)
    location_long = Column(Float)

    patient = relationship("User", foreign_keys=[patient_id], back_populates="emergency_sessions")
    warrior = relationship("Warrior", foreign_keys=[warrior_id], back_populates="emergency_sessions")
