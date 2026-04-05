"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, CheckCircle, Droplets, Sprout, Wind } from "lucide-react";

const initiatives = [
    { id: 1, title: "Drought-Resistant Seeds", icon: Sprout, cost: 500, metric: "1 farmer supported", desc: "Provides high-yield seeds that require 30% less water for an entire acre.", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
    { id: 2, title: "Solar Water Pumps", icon: Droplets, cost: 5000, metric: "1 micro-farm irrigated", desc: "Helps replace diesel pumps with clean solar energy, directly cutting emissions.", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { id: 3, title: "Flood Resilience Kits", icon: Wind, cost: 1500, metric: "1 family secured", desc: "Emergency supplies and smart soil drainage solutions for extreme weather.", color: "text-blue-300", bg: "bg-blue-300/10", border: "border-blue-300/20" }
];

export default function DonationsPage() {
    const [selectedAmt, setSelectedAmt] = useState<number | null>(null);
    const [customAmt, setCustomAmt] = useState("");
    const [success, setSuccess] = useState(false);
    const [selectedInitiative, setSelectedInitiative] = useState<number | null>(null);

    const handleDonate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAmt && !customAmt) return;
        setSuccess(true);
        setTimeout(() => {
            setSuccess(false);
            setSelectedAmt(null);
            setCustomAmt("");
            setSelectedInitiative(null);
        }, 4000);
    };

    return (
        <div className="min-h-screen bg-harit-dark pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-red-500/10 text-red-400 rounded-full mb-6">
                        <Heart size={32} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Support Green Agriculture</h1>
                    <p className="text-xl text-gray-300">
                        For many small farmers, the transition to sustainable farming has a high initial cost. Your donation directly funds eco-friendly equipment and seeds.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* Left Column: Initiatives */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6">Select an Initiative to Support</h2>
                        <div className="space-y-4">
                            {initiatives.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => { setSelectedInitiative(item.id); setSelectedAmt(item.cost); setCustomAmt(""); }}
                                    className={`cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${selectedInitiative === item.id
                                            ? 'border-harit-accent bg-harit-surface'
                                            : 'border-gray-800 bg-[#03150F] hover:border-gray-600'
                                        }`}
                                >
                                    <div className="flex gap-5">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.bg} ${item.color} ${item.border} border`}>
                                            <item.icon size={28} />
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                                                <span className="font-bold text-harit-accent hidden sm:block">₹{item.cost}</span>
                                            </div>
                                            <p className="text-sm text-gray-400 mb-3">{item.desc}</p>
                                            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-md text-xs font-medium text-gray-300 border border-white/5">
                                                <Heart size={12} className="text-red-400" />
                                                Impact: {item.metric}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Payment Form */}
                    <div className="bg-harit-surface border border-harit-primary text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Sprout size={120} />
                        </div>

                        <h2 className="text-2xl font-bold mb-8 relative z-10">Make a Donation</h2>

                        {success ? (
                            <div className="text-center py-12 animate-fade-in-up">
                                <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                                <p className="text-gray-300">Your contribution has been securely processed. A receipt has been sent to your email.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleDonate} className="relative z-10">
                                <div className="mb-6">
                                    <label className="block text-sm text-gray-400 mb-3 font-medium uppercase tracking-wider">Select Amount</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[500, 1500, 5000].map(amt => (
                                            <button
                                                key={amt}
                                                type="button"
                                                onClick={() => { setSelectedAmt(amt); setCustomAmt(""); }}
                                                className={`py-3 rounded-xl border text-lg font-bold transition-all ${selectedAmt === amt && !customAmt ? 'bg-harit-accent text-harit-dark border-transparent shadow-lg shadow-harit-accent/20' : 'bg-transparent text-gray-300 border-gray-700 hover:border-gray-500'
                                                    }`}
                                            >
                                                ₹{amt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <label className="block text-sm text-gray-400 mb-3 font-medium uppercase tracking-wider">Or Custom Amount</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">₹</span>
                                        <input
                                            type="number"
                                            value={customAmt}
                                            onChange={(e) => { setCustomAmt(e.target.value); setSelectedAmt(null); }}
                                            placeholder="Enter amount"
                                            className="w-full bg-[#03150F] border border-gray-700 rounded-xl py-4 pl-10 pr-4 text-white text-lg focus:outline-none focus:border-harit-accent focus:ring-1 focus:ring-harit-accent transition"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Full Name"
                                        className="w-full bg-[#03150F] border border-gray-700 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-harit-accent transition"
                                    />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Email Address"
                                        className="w-full bg-[#03150F] border border-gray-700 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-harit-accent transition"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={!selectedAmt && !customAmt}
                                    className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Pay via UPI / Card
                                </button>

                                <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
                                    🔒 Secured by Stripe & Razorpay
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
