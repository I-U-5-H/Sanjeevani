import React, { useContext, useState } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Shield, CheckCircle, MapPin, Navigation } from 'lucide-react';

const WarriorDashboard = () => {
    const { user, warriorStatus, toggleWarriorStatus, login } = useContext(GlobalContext);
    const [mockUserId, setMockUserId] = useState(1); // Assuming user ID 1 for prototype

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
                <Shield size={64} className="text-gray-300" />
                <h2 className="text-xl font-bold text-gray-600">Please Login to Access Warrior Dashboard</h2>
                <button onClick={() => login("ABHA123456")} className="btn-primary bg-brand-blue text-white px-6 py-2 rounded-lg">
                    Login / Register
                </button>
            </div>
        );
    }

    // In a real app we'd get the warrior ID from the backend. 
    // Here we'll just toggle for ID 1.
    const handleToggle = () => {
        toggleWarriorStatus(1, !warriorStatus.isActive);
    };

    return (
        <div className="space-y-6">
            <div className="bg-brand-blue rounded-2xl p-8 text-white">
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Welcome, Warrior {user.name}</h1>
                        <p className="text-blue-200">Your commitment saves lives.</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className={`px-4 py-2 rounded-full font-bold text-sm ${warriorStatus.isActive ? 'bg-green-500 text-white' : 'bg-gray-500 text-gray-200'}`}>
                            {warriorStatus.isActive ? 'ON DUTY' : 'OFF DUTY'}
                        </span>
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        onClick={handleToggle}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-colors ${warriorStatus.isActive ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
                    >
                        {warriorStatus.isActive ? 'Go Offline' : 'Go Online for Duty'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Shield className="text-brand-blue" />
                        Certification Status
                    </h3>
                    <div className="flex items-center gap-3 text-green-600 bg-green-50 p-4 rounded-xl">
                        <CheckCircle size={20} />
                        <span className="font-medium">Verified First Responder</span>
                    </div>
                    <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Missions Completed</span>
                            <span className="font-bold text-gray-900">127</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Rating</span>
                            <span className="font-bold text-gray-900">4.9 ★</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Navigation className="text-brand-orange" />
                        Active Emergency
                    </h3>
                    {warriorStatus.isActive ? (
                        <div className="text-center py-8 text-gray-500">
                            <div className="animate-pulse">
                                <Shield size={48} className="mx-auto mb-4 text-gray-300" />
                                <p>Scanning for nearby emergencies...</p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-500">You are currently offline.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WarriorDashboard;
