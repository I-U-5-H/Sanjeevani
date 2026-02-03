import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, HeartPulse, Activity, ShieldAlert, MonitorPlay, FileText } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
    const navItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Health Profile', path: '/health-profile', icon: FileText },
        { name: 'Heart Rate', path: '/heart-rate', icon: HeartPulse },
        { name: 'First Aid', path: '/first-aid', icon: Activity },
        { name: 'Warriors', path: '/warrior', icon: ShieldAlert },
        { name: 'Emerg. Dashboard', path: '/emergency', icon: MonitorPlay },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
            <div className="p-6 border-b border-gray-100 flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-blue-700 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                    S
                </div>
                <span className="text-xl font-bold text-gray-800 tracking-tight">Sanjeevani</span>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => clsx(
                            "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                            isActive
                                ? "bg-blue-50 text-blue-700"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        )}
                    >
                        <item.icon size={20} />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="bg-blue-50 rounded-xl p-4">
                    <h4 className="text-sm font-semibold text-blue-900">Emergency?</h4>
                    <p className="text-xs text-blue-700 mt-1">Press the SOS button immediately if you need help.</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
