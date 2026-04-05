"use client";

import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Bell, ArrowUpRight, ArrowDownRight, Wallet, Leaf, TrendingUp, IndianRupee } from "lucide-react";

// Mock Data
const carbonData = [
    { month: "Jan", credits: 2.1 },
    { month: "Feb", credits: 2.4 },
    { month: "Mar", credits: 3.1 },
    { month: "Apr", credits: 3.8 },
    { month: "May", credits: 4.5 },
    { month: "Jun", credits: 5.2 },
    { month: "Jul", credits: 4.8 },
];

const notifications = [
    { id: 1, text: "Tata Motors purchased 1.5 tons of your credits.", time: "2 hours ago", type: "success" },
    { id: 2, text: "Your farm satellite rescan is scheduled for tomorrow.", time: "1 day ago", type: "info" },
    { id: 3, text: "₹4,500 successfully withdrawn to your UPI.", time: "3 days ago", type: "success" },
];

export default function FarmerDashboard() {
    const [selling, setSelling] = useState(false);
    const [withdrawing, setWithdrawing] = useState(false);

    return (
        <div className="min-h-screen bg-harit-dark pt-8 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Farmer Dashboard</h1>
                        <p className="text-gray-400 mt-1">Welcome back, Rajesh! Here's your farm's carbon tracking.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="bg-gray-800 p-2 rounded-full text-gray-300 hover:text-white relative">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="h-10 w-10 bg-harit-primary rounded-full flex items-center justify-center font-bold text-white border-2 border-harit-accent">
                            R
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {/* Card 1: Carbon Credits */}
                    <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6 hover:border-harit-primary-light transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
                                <Leaf size={24} />
                            </div>
                            <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-medium flex items-center gap-1">
                                <ArrowUpRight size={14} /> 12%
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Total Credits Earned</p>
                        <h3 className="text-3xl font-bold text-white mb-1">18.4 <span className="text-lg font-medium text-gray-500">Tons</span></h3>
                        <p className="text-sm text-gray-500">From 4 acres of land</p>
                    </div>

                    {/* Card 2: Earnings */}
                    <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6 hover:border-yellow-500/50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-400">
                                <IndianRupee size={24} />
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Equivalent Earnings</p>
                        <h3 className="text-3xl font-bold text-harit-accent mb-1">₹55,200</h3>
                        <p className="text-sm text-gray-500">Available for withdrawal</p>
                    </div>

                    {/* Card 3: AI Prediction */}
                    <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                                <TrendingUp size={24} />
                            </div>
                            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium">AI Predict</span>
                        </div>
                        <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Estimated Next Year</p>
                        <h3 className="text-3xl font-bold text-white mb-1">24.5 <span className="text-lg font-medium text-gray-500">Tons</span></h3>
                        <p className="text-sm text-gray-500">Based on recent crop patterns</p>
                    </div>
                </div>

                {/* Chart & Actions Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">

                    <div className="lg:col-span-2 bg-harit-surface border border-gray-800 rounded-2xl p-6">
                        <h3 className="text-lg font-bold text-white mb-6">Carbon Generation (Monthly)</h3>
                        <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={carbonData}>
                                    <defs>
                                        <linearGradient id="colorCredits" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0B3D2E" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#0B3D2E" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                                    <XAxis dataKey="month" stroke="#a0aec0" tick={{ fill: '#a0aec0' }} axisLine={false} tickLine={false} />
                                    <YAxis stroke="#a0aec0" tick={{ fill: '#a0aec0' }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#051F17', borderColor: '#16634b', color: '#E3F2E1', borderRadius: '8px' }}
                                        itemStyle={{ color: '#FFD166' }}
                                    />
                                    <Area type="monotone" dataKey="credits" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCredits)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Actions & Notifications */}
                    <div className="space-y-6">
                        <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <button
                                    onClick={() => setSelling(true)}
                                    className="w-full bg-harit-primary hover:bg-harit-primary-light text-white font-medium py-3 px-4 rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-lg"
                                >
                                    <Leaf size={18} />
                                    Sell Credits on Market
                                </button>
                                <button
                                    onClick={() => setWithdrawing(true)}
                                    className="w-full bg-harit-accent hover:bg-yellow-400 text-harit-dark font-semibold py-3 px-4 rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-lg"
                                >
                                    <Wallet size={18} />
                                    Withdraw to UPI
                                </button>
                            </div>
                        </div>

                        <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6 h-[256px] overflow-hidden flex flex-col">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Recent Notifications</h3>
                            <div className="space-y-4 overflow-y-auto flex-1 pr-2 custom-scrollbar">
                                {notifications.map(notif => (
                                    <div key={notif.id} className="flex gap-3">
                                        <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${notif.type === 'success' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                                        <div>
                                            <p className="text-sm text-gray-200">{notif.text}</p>
                                            <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Mock Modals base overlay */}
            {(selling || withdrawing) && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-harit-surface border border-gray-700 rounded-2xl p-6 max-w-sm w-full animate-fade-in-up">
                        <h3 className="text-xl font-bold text-white mb-2">
                            {selling ? "List for Sale" : "Withdraw Funds"}
                        </h3>
                        <p className="text-gray-400 text-sm mb-6">
                            {selling ? "List your available 18.4 tons of carbon credits on the MNC exchange." : "Transfer ₹55,200 instantly to your linked UPI ID."}
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => { setSelling(false); setWithdrawing(false); }}
                                className="flex-1 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => { setSelling(false); setWithdrawing(false); alert("Success!"); }}
                                className="flex-1 py-2 rounded-lg bg-harit-accent text-harit-dark font-bold hover:bg-yellow-400"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
