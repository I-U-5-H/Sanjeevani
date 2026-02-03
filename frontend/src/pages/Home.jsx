import React from 'react';
import { Shield, Clock, MapPin, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <section className="bg-brand-blue rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-2xl space-y-6">
                    <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wider text-blue-100 uppercase border border-white/20">
                        IN Aatmnirbhar Bharat Initiative
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        Every Second Counts. <br />
                        <span className="text-brand-orange">Sanjeevani Saves.</span>
                    </h1>
                    <p className="text-lg text-blue-100 max-w-lg">
                        India's first hyper-local emergency response network. Like Uber, but for saving lives during the "Golden Hour".
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                            onClick={() => navigate('/emergency')}
                            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-900/20 transition-transform active:scale-95"
                        >
                            ACTIVATE SOS
                        </button>
                        <button
                            onClick={() => navigate('/warrior')}
                            className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white/10 text-white font-semibold rounded-xl transition-colors"
                        >
                            Become a Health Warrior
                        </button>
                    </div>
                </div>

                {/* Decorative background circle */}
                <div className="absolute -right-20 -bottom-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
            </section>

            {/* Stats Row */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Avg. Response Time", value: "< 7 min", icon: Clock },
                    { label: "Active Warriors", value: "10,000+", icon: Shield },
                    { label: "Lives Impacted", value: "1,250", icon: Heart },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-brand-blue">
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Quick Guides Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">First Aid <span className="text-brand-orange">Quick Guides</span></h2>
                    <button className="text-brand-blue font-medium hover:underline">View all</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: "Cardiac Arrest / CPR", steps: "4 steps", color: "bg-red-50 text-red-600" },
                        { title: "Heavy Bleeding", steps: "4 steps", color: "bg-orange-50 text-orange-600" },
                        { title: "Burn Injuries", steps: "4 steps", color: "bg-yellow-50 text-yellow-600" }
                    ].map((guide, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <div className={`w-12 h-12 ${guide.color} rounded-full flex items-center justify-center mb-4`}>
                                <Activity size={24} />
                            </div>
                            <h3 className="font-bold text-lg text-gray-900 mb-1">{guide.title}</h3>
                            <p className="text-sm text-gray-500">{guide.steps}</p>

                            <div className="mt-6 flex flex-col gap-3">
                                {[1, 2, 3].map(step => (
                                    <div key={step} className="flex items-center gap-3 text-sm text-gray-600">
                                        <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-semibold text-gray-500">{step}</span>
                                        <span>Step description here...</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
