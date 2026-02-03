import React, { createContext, useReducer, useEffect, useState } from 'react';
import io from 'socket.io-client';
import axios from 'axios';

// Initial State
const initialState = {
    user: null, // { id, abha_id, name, ... }
    warriorStatus: { isActive: false, isVerified: false },
    emergencySession: null, // { id, status, warrior_location: {lat, long} }
    socket: null
};

// Create Context
export const GlobalContext = createContext(initialState);

// Reducer
const AppReducer = (state, action) => {
    switch (action.type) {
        case 'SET_USER':
            return { ...state, user: action.payload };
        case 'SET_SOCKET':
            return { ...state, socket: action.payload };
        case 'TOGGLE_WARRIOR':
            return { ...state, warriorStatus: { ...state.warriorStatus, isActive: action.payload } };
        case 'SET_EMERGENCY':
            return { ...state, emergencySession: action.payload };
        case 'UPDATE_WARRIOR_LOCATION':
            if (!state.emergencySession) return state;
            return {
                ...state,
                emergencySession: {
                    ...state.emergencySession,
                    warrior_location: action.payload
                }
            };
        default:
            return state;
    }
};

// Provider Component
export const GlobalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AppReducer, initialState);
    const [socket, setSocket] = useState(null);

    // Initialize Socket
    useEffect(() => {
        const newSocket = io('http://localhost:8000', {
            path: '/ws/socket.io',
            transports: ['websocket'],
            autoConnect: true
        });

        setSocket(newSocket);
        dispatch({ type: 'SET_SOCKET', payload: newSocket });

        return () => newSocket.close();
    }, []);

    // Socket Event Listeners
    useEffect(() => {
        if (!socket) return;

        socket.on('emergency_alert', (data) => {
            console.log("Emergency Alert Received!", data);
            // In a real app, only show if nearby. For prototype, show all.
            // dispatch({ type: 'SET_EMERGENCY', payload: data }); 
            // We might handle this in Warrior Dashboard specifically
        });

        socket.on('warrior_location', (data) => {
            console.log("Warrior Location Update:", data);
            dispatch({ type: 'UPDATE_WARRIOR_LOCATION', payload: data });
        });

    }, [socket]);

    // Actions
    async function login(abha_id) {
        try {
            const res = await axios.post('http://localhost:8000/auth/login', { abha_id });
            dispatch({ type: 'SET_USER', payload: res.data });
            return res.data;
        } catch (error) {
            console.error("Login failed", error);
        }
    }

    async function createEmergency(type, lat, long, patient_id) {
        try {
            const res = await axios.post('http://localhost:8000/emergency/create', {
                patient_id, type, location_lat: lat, location_long: long
            });
            dispatch({ type: 'SET_EMERGENCY', payload: res.data });

            // Join room
            if (socket) {
                socket.emit('join_emergency_room', { session_id: res.data.id, role: 'patient' });
            }
            return res.data;
        } catch (error) {
            console.error("Failed to create emergency", error);
        }
    }

    async function toggleWarriorStatus(warrior_id, isActive) {
        try {
            const res = await axios.post('http://localhost:8000/warrior/toggle', {
                warrior_id, is_active: isActive
            });
            dispatch({ type: 'TOGGLE_WARRIOR', payload: isActive });
        } catch (error) {
            console.error("Failed to toggle warrior status", error);
        }
    }

    return (
        <GlobalContext.Provider value={{
            user: state.user,
            warriorStatus: state.warriorStatus,
            emergencySession: state.emergencySession,
            socket: state.socket,
            login,
            createEmergency,
            toggleWarriorStatus
        }}>
            {children}
        </GlobalContext.Provider>
    );
};
