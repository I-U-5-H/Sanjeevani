import React, { useContext } from 'react';
import { User, Phone } from 'lucide-react';
import { GlobalContext } from '../context/GlobalState';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const { user, login } = useContext(GlobalContext);
    const navigate = useNavigate();

    const handleLogin = () => {
        // Simulate login
        login("ABHA123456");
    };

    const handleSOS = () => {
        navigate('/emergency');
    };

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
            {/* Mobile Menu Trigger (Hidden on Desktop) */}
            <div className="md:hidden">
                <span className="font-bold text-lg">Sanjeevani</span>
            </div>

            <div className="flex-1"></div> {/* Spacer */}

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
                        <User size={16} className="text-gray-500" />
                        {user.name}
                    </div>
                ) : (
                    <button
                        onClick={handleLogin}
                        className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        Login
                    </button>
                )}

                <button
                    onClick={handleSOS}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-red-200 transition-all active:scale-95 animate-pulse"
                >
                    <Phone size={18} />
                    Emergency: 112
                </button>
            </div>
        </header>
    );
};

export default Header;
