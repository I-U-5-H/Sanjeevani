import socketio
from typing import Dict

# Create a Socket.IO server
sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')

# Map session IDs to connected SIDs for targeting messages
# Structure: { session_id: { "patient": sid, "warrior": sid } }
active_connections: Dict[str, Dict[str, str]] = {}

@sio.event
async def connect(sid, environ):
    print(f"Client connected: {sid}")

@sio.event
async def disconnect(sid):
    print(f"Client disconnected: {sid}")
    # Cleanup logic if needed (remove from active_connections)

@sio.event
async def join_emergency_room(sid, data):
    # data: {"session_id": 123, "role": "patient" | "warrior"}
    session_id = str(data.get("session_id"))
    role = data.get("role")
    
    if session_id not in active_connections:
        active_connections[session_id] = {}
    
    active_connections[session_id][role] = sid
    print(f"SID {sid} joined session {session_id} as {role}")
    await sio.emit("room_joined", {"status": "success", "session_id": session_id, "role": role}, to=sid)

@sio.event
async def location_update(sid, data):
    # data: {"session_id": 123, "lat": 12.34, "long": 56.78, "role": "warrior"}
    session_id = str(data.get("session_id"))
    role = data.get("role")
    lat = data.get("lat")
    lng = data.get("long") # usage of 'long' or 'lng' to be consistent

    print(f"Location update for session {session_id} from {role}: {lat}, {lng}")

    if session_id in active_connections:
        # If warrior sends update, send to patient
        if role == "warrior":
            patient_sid = active_connections[session_id].get("patient")
            if patient_sid:
                await sio.emit("warrior_location", {"lat": lat, "long": lng}, to=patient_sid)
        
        # If patient sends update, send to warrior (optional, if patient is moving)
        elif role == "patient":
            warrior_sid = active_connections[session_id].get("warrior")
            if warrior_sid:
                await sio.emit("patient_location", {"lat": lat, "long": lng}, to=warrior_sid)

async def broadcast_sos_to_warriors(emergency_data):
    # In a real app, we would query active warriors near the location
    # For this prototype, we'll simply broadcast to all connected clients 
    # (or you could maintain a separate "warriors_lobby" room)
    print(f"Broadcasting SOS: {emergency_data}")
    await sio.emit("emergency_alert", emergency_data)
