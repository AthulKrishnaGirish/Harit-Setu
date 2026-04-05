"use client";

import { useState } from "react";
import { Filter, Search, ShieldCheck, BarChart4, History, Building, ChevronDown, CheckCircle } from "lucide-react";

// Mock Data
const availableCredits = [
    { id: 101, farmer: "Rajesh Kumar", location: "Punjab, India", type: "Wheat Farm", amount: 18.4, price: 150000, verified: true },
    { id: 102, farmer: "Ananya Desai", location: "Gujarat, India", type: "Cotton Crop", amount: 4.2, price: 34500, verified: true },
    { id: 103, farmer: "Suresh Singh", location: "UP, India", type: "Sugarcane", amount: 32.1, price: 260000, verified: true },
    { id: 104, farmer: "Priya Patel", location: "Maharashtra", type: "Mixed Agri", amount: 8.5, price: 71000, verified: true },
    { id: 105, farmer: "Aman Reddy", location: "Telangana", type: "Rice Paddy", amount: 12.0, price: 98000, verified: true },
];

export default function MNCDashboard() {
    const [filterRegion, setFilterRegion] = useState("All Regions");
    const [filterType, setFilterType] = useState("All Types");
    const [buying, setBuying] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-[#051F17] pt-8 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">ESG Procurement Dashboard</h1>
                        <p className="text-gray-400 mt-1">Tata Motors • ESG Compliance Target: <span className="text-harit-accent font-medium">10,000 Tons</span></p>
                    </div>
                    <div className="flex items-center gap-4 bg-harit-surface px-4 py-2 border border-gray-800 rounded-full">
                        <div className="flex gap-2 text-sm">
                            <span className="text-gray-400">Secured:</span>
                            <span className="text-green-400 font-bold tracking-wider">2,104 Tons</span>
                        </div>
                        <div className="w-px h-4 bg-gray-600"></div>
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                            T
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Sidebar / Filters */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6">
                            <div className="flex items-center gap-2 text-white font-bold mb-6">
                                <Filter size={18} /> Filters
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Region</label>
                                    <div className="relative">
                                        <select
                                            className="w-full bg-[#03150F] border border-gray-700 text-white text-sm rounded-lg py-2.5 px-3 appearance-none focus:outline-none focus:border-harit-accent"
                                            value={filterRegion}
                                            onChange={(e) => setFilterRegion(e.target.value)}
                                        >
                                            <option>All Regions</option>
                                            <option>Punjab</option>
                                            <option>Gujarat</option>
                                            <option>Maharashtra</option>
                                            <option>Uttar Pradesh</option>
                                            <option>Telangana</option>
                                        </select>
                                        <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Farm Type</label>
                                    <div className="relative">
                                        <select
                                            className="w-full bg-[#03150F] border border-gray-700 text-white text-sm rounded-lg py-2.5 px-3 appearance-none focus:outline-none focus:border-harit-accent"
                                            value={filterType}
                                            onChange={(e) => setFilterType(e.target.value)}
                                        >
                                            <option>All Types</option>
                                            <option>Wheat Farm</option>
                                            <option>Rice Paddy</option>
                                            <option>Sugarcane</option>
                                            <option>Mixed Agri</option>
                                        </select>
                                        <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-800">
                                    <label className="text-xs text-gray-400 uppercase tracking-wider mb-3 block">Bulk Options</label>
                                    <button className="w-full bg-[#03150F] hover:bg-gray-800 border border-gray-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition duration-200">
                                        Buy All Available (75.2 Tons)
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats sidebar */}
                        <div className="bg-harit-surface border border-gray-800 rounded-2xl p-6">
                            <div className="flex items-center gap-2 text-white font-bold mb-4">
                                <BarChart4 size={18} /> ESG Reporting
                            </div>
                            <p className="text-xs text-gray-400 mb-4 tracking-wide leading-relaxed">
                                Tokens automatically recorded on-chain, exportable for SEBI BRSR reports.
                            </p>
                            <button className="w-full flex items-center justify-center gap-2 bg-transparent border border-harit-accent text-harit-accent hover:bg-harit-accent hover:text-[#051F17] py-2 text-sm font-semibold rounded-lg transition">
                                Export BRSR Data
                            </button>
                        </div>

                        <div className="bg-harit-surface border border-gray-800 rounded-2xl p-4 flex items-center gap-3">
                            <History className="text-gray-400" size={20} />
                            <span className="text-sm text-gray-300 font-medium">Purchase History</span>
                        </div>
                    </div>

                    {/* Main Marketplace */}
                    <div className="lg:col-span-3">

                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <Building size={20} className="text-harit-accent" />
                                Carbon Market Exchange
                            </h2>

                            <div className="relative w-64 hidden sm:block">
                                <Search size={16} className="absolute left-3 top-2.5 text-gray-500" />
                                <input
                                    type="text"
                                    placeholder="Search farmers or regions..."
                                    className="w-full bg-harit-surface border border-gray-700 rounded-full py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-harit-primary-light"
                                />
                            </div>
                        </div>

                        {/* Card List */}
                        <div className="space-y-4">
                            {availableCredits.map((item) => (
                                <div key={item.id} className="bg-harit-surface border border-gray-800 rounded-2xl p-5 hover:border-harit-primary-light hover:bg-[#08291F] transition duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                                    <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Farmer</p>
                                            <p className="text-white font-medium flex items-center gap-1">
                                                {item.farmer}
                                                {item.verified && <ShieldCheck size={14} className="text-blue-400" />}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Location</p>
                                            <p className="text-gray-300 text-sm">{item.location}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Carbon Vol</p>
                                            <p className="text-white font-bold">{item.amount} <span className="text-xs font-normal text-gray-400">Tons</span></p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Price</p>
                                            <p className="text-harit-accent font-bold">₹{item.price.toLocaleString()}</p>
                                        </div>
                                    </div>

                                    <div className="flex-shrink-0">
                                        <button
                                            onClick={() => setBuying(item.id)}
                                            className="w-full sm:w-auto bg-white text-[#051F17] hover:bg-gray-200 font-semibold px-6 py-2 rounded-xl transition shadow"
                                        >
                                            Acquire
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>

            {/* Purchase Modal */}
            {buying && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-harit-surface border border-gray-700 rounded-2xl p-6 max-w-sm w-full animate-fade-in-up">
                        <div className="text-green-500 mb-4 flex justify-center">
                            <ShieldCheck size={48} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 text-center">Confirm Acquisition</h3>
                        <p className="text-gray-400 text-sm mb-6 text-center">
                            You are about to securely acquire carbon credits. Funds will be directly transferred to the farmer's UPI via our escrow contract.
                        </p>
                        <div className="bg-[#03150F] p-4 rounded-xl mb-6 space-y-2 text-sm">
                            <div className="flex justify-between text-gray-400"><span>Network Fee:</span><span>₹0</span></div>
                            <div className="flex justify-between text-white font-bold pt-2 border-t border-gray-800">
                                <span>Total Deducted:</span>
                                <span className="text-harit-accent">₹{availableCredits.find(c => c.id === buying)?.price.toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setBuying(null)}
                                className="flex-1 py-3 rounded-xl border border-gray-600 text-gray-300 hover:bg-gray-800 font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => { setBuying(null); alert("Credits acquired & instantly minted on blockchain!"); }}
                                className="flex-1 py-3 rounded-xl bg-harit-primary hover:bg-harit-primary-light text-white font-bold transition shadow-lg shadow-harit-primary/25 flex items-center justify-center gap-1"
                            >
                                <CheckCircle size={18} /> Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
