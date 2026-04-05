"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

function AuthContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialRole = searchParams.get("role") === "mnc" ? "mnc" : "farmer";

    const [role, setRole] = useState<"farmer" | "mnc">(initialRole);
    const [isLogin, setIsLogin] = useState(true);
    const [step, setStep] = useState<"input" | "otp">("input");
    const [loading, setLoading] = useState(false);

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        setStep("otp");
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Mock authentication delay
        setTimeout(() => {
            setLoading(false);
            if (role === "farmer") {
                router.push("/farmer/dashboard");
            } else {
                router.push("/mnc/dashboard");
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-harit-dark py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-harit-primary/20 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-harit-accent/10 blur-[120px]"></div>

            <div className="max-w-md w-full space-y-8 bg-harit-surface p-10 rounded-3xl shadow-2xl border border-gray-800 z-10">
                <div className="text-center">
                    <Link href="/" className="inline-block text-4xl font-bold text-harit-accent mb-2">
                        🌱
                    </Link>
                    <h2 className="text-center text-3xl font-extrabold text-white">
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-400">
                        {role === "farmer" ? "Empowering your harvest" : "Invest in sustainable impact"}
                    </p>
                </div>

                {/* Role Toggle */}
                <div className="flex rounded-full bg-gray-900 p-1">
                    <button
                        onClick={() => { setRole("farmer"); setStep("input"); }}
                        className={`flex-1 py-3 text-sm font-semibold rounded-full transition-all duration-300 ${role === "farmer" ? "bg-harit-primary text-white shadow-lg" : "text-gray-400 hover:text-white"
                            }`}
                    >
                        👨‍🌾 Farmer
                    </button>
                    <button
                        onClick={() => { setRole("mnc"); setStep("input"); }}
                        className={`flex-1 py-3 text-sm font-semibold rounded-full transition-all duration-300 ${role === "mnc" ? "bg-harit-primary text-white shadow-lg" : "text-gray-400 hover:text-white"
                            }`}
                    >
                        🏢 MNC / Corp
                    </button>
                </div>

                <form className="mt-8 space-y-6" onSubmit={step === "input" ? handleNext : handleSubmit}>
                    {step === "input" ? (
                        <div className="space-y-4">
                            {!isLogin && (
                                <div>
                                    <label htmlFor="name" className="sr-only">Full Name</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        className="appearance-none rounded-xl relative block w-full px-4 py-4 border border-gray-700 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-harit-accent focus:border-transparent sm:text-sm transition"
                                        placeholder="Full Name / Company Name"
                                    />
                                </div>
                            )}
                            <div>
                                <label htmlFor="contact" className="sr-only">Contact Details</label>
                                <input
                                    id="contact"
                                    name="contact"
                                    type={role === "farmer" ? "tel" : "email"}
                                    required
                                    className="appearance-none rounded-xl relative block w-full px-4 py-4 border border-gray-700 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-harit-accent focus:border-transparent sm:text-sm transition"
                                    placeholder={role === "farmer" ? "Mobile Number (e.g. +91 98765 43210)" : "Corporate Email Address"}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4 animate-fade-in-up">
                            <p className="text-center text-sm text-gray-400">
                                Enter the 6-digit OTP sent to your {role === "farmer" ? "mobile number" : "email"}
                            </p>
                            <div>
                                <label htmlFor="otp" className="sr-only">OTP</label>
                                <input
                                    id="otp"
                                    name="otp"
                                    type="text"
                                    maxLength={6}
                                    required
                                    className="appearance-none rounded-xl relative block w-full px-4 py-4 border border-gray-700 bg-gray-900 text-white placeholder-gray-500 text-center tracking-[0.5em] text-xl focus:outline-none focus:ring-2 focus:ring-harit-accent focus:border-transparent transition"
                                    placeholder="------"
                                    defaultValue="123456"
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-semibold rounded-xl text-harit-dark bg-harit-accent hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-harit-accent transition duration-300"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-harit-dark border-t-transparent rounded-full animate-spin"></div>
                                    Verifying...
                                </span>
                            ) : step === "input" ? (
                                "Send OTP"
                            ) : (
                                "Verify & Secure Login"
                            )}
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-400">
                        {isLogin ? "New to Harit Setu?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={() => { setIsLogin(!isLogin); setStep("input"); }}
                            className="font-medium text-harit-accent hover:text-yellow-400 transition"
                        >
                            {isLogin ? "Create one now" : "Go to Login"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function Login() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-harit-dark flex items-center justify-center"><div className="w-8 h-8 border-4 border-harit-accent border-t-transparent flex rounded-full animate-spin"></div></div>}>
            <AuthContent />
        </Suspense>
    );
}
