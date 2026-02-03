import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalState';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import EmergencyDashboard from './pages/EmergencyDashboard';
import WarriorDashboard from './pages/WarriorDashboard';

function App() {
    return (
        <GlobalProvider>
            <Router>
                <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
                    {/* Sidebar */}
                    <Sidebar />

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col h-screen overflow-hidden">
                        <Header />
                        <main className="flex-1 overflow-y-auto p-6 relative">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/emergency" element={<EmergencyDashboard />} />
                                <Route path="/warrior" element={<WarriorDashboard />} />
                                <Route path="/health-profile" element={<div className="p-10 text-xl font-bold text-gray-500">Health Profile Feature Coming Soon</div>} />
                            </Routes>
                        </main>
                    </div>
                </div>
            </Router>
        </GlobalProvider>
    );
}

export default App;
