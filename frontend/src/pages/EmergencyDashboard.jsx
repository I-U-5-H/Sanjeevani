import React, { useContext, useState, useEffect } from 'react';
import { GlobalContext } from '../context/GlobalState';
import EmergencyMap from '../components/EmergencyMap';
import { AlertTriangle, Phone, Activity } from 'lucide-react';

const EmergencyDashboard = () => {
    const { createEmergency, emergencySession, user } = useContext(GlobalContext);
    const [isTriggering, setIsTriggering] = useState(false);

    const handleSOS = async () => {
        setIsTriggering(true);
        // Simulate getting location
        const mockLat = 28.6139;
        const mockLong = 77.2090;

        // Ensure user is logged in or use a dummy ID
        const patientId = user ? user.id : 1;

        await createEmergency("General SOS", mockLat, mockLong, patientId);
        setIsTriggering(false);
    };

    if (emergencySession) {
        return (
            <div className="flex flex-col h-full gap-4">
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center justify-between animate-pulse">
                    <div className="flex items-center gap-4">
                        <div className="bg-red-600 text-white p-3 rounded-full">
                            <AlertTriangle size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-red-700">SOS ACTIVE</h2>
                            <p className="text-red-900">Searching for nearest Health Warriors...</p>
                        </div>
                    </div>
                    <button className="bg-white border border-red-200 text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-50">
                        Cancel SOS
                    </button>
                </div>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-1">
                        <EmergencyMap
                            patientLoc={{ lat: emergencySession.location_lat, long: emergencySession.location_long }}
                            warriorLoc={emergencySession.warrior_location}
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-gray-700 mb-4">Live Status</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                                    <span className="text-sm font-medium">Broadcasting Location</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                    <span className="text-sm font-medium">{emergencySession.warrior_location ? "Warrior En Route" : "Connecting to Warriors..."}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                            <h3 className="font-bold text-blue-800 mb-2">Instructions</h3>
                            <ul className="list-disc pl-5 text-sm text-blue-700 space-y-2">
                                <li>Stay calm and do not move if injured.</li>
                                <li>Keep your phone line open.</li>
                                <li>A Health Warrior will contact you shortly.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-4 text-center">
            <div className="max-w-md space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">Emergency SOS</h1>
                <p className="text-gray-500">Pressing the button below will instantly alert nearby trained Health Warriors and share your live location.</p>
            </div>

            <button
                onClick={handleSOS}
                disabled={isTriggering}
                className="w-64 h-64 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-2xl shadow-red-500/50 flex flex-col items-center justify-center text-white border-8 border-red-400/30 transform transition-all active:scale-95 hover:scale-105"
            >
                <Phone size={64} className="mb-2" />
                <span className="text-2xl font-bold tracking-wider">
                    {isTriggering ? "ACTIVATING..." : "SOS"}
                </span>
            </button>

            <div className="flex items-center gap-2 text-sm text-gray-400">
                <Activity size={16} />
                <span>Only use in genuine emergencies</span>
            </div>
        </div>
    );
};

export default EmergencyDashboard;
