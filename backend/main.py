from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import socketio
from . import models, database, socket_manager
from .routers import auth, warrior, emergency

# Create DB Tables
models.Base.metadata.create_all(bind=database.engine)

# Initialize FastAPI
app = FastAPI(title="Sanjeevani API", version="1.0.0")

# Mount Socket.IO
app.mount("/ws", socketio.ASGIApp(socket_manager.sio))

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for prototype
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router)
app.include_router(warrior.router)
app.include_router(emergency.router)

@app.get("/")
def read_root():
    return {"message": "Sanjeevani Emergency Response System Active"}
