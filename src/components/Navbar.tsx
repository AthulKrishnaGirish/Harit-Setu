import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full bg-harit-surface border-b border-harit-primary-light sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold text-harit-accent flex items-center gap-2">
                            <span className="text-3xl">🌱</span> Harit Setu
                        </Link>
                    </div>

                    <div className="hidden md:flex flex-1 justify-center space-x-8">
                        <Link href="/farmer/dashboard" className="text-harit-secondary hover:text-white transition">Farmers</Link>
                        <Link href="/mnc/dashboard" className="text-harit-secondary hover:text-white transition">Corporate</Link>
                        <Link href="/donations" className="text-harit-secondary hover:text-white transition">Donations</Link>
                        <Link href="/#technology" className="text-harit-secondary hover:text-white transition">Technology</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="hidden md:flex items-center gap-1 text-harit-secondary hover:text-white text-sm font-medium bg-harit-dark px-3 py-1.5 rounded-lg border border-gray-700 transition">
                            🌍 English | <span className="opacity-50">हिन्दी</span>
                        </button>
                        <Link
                            href="/login"
                            className="bg-harit-accent text-harit-dark hover:bg-yellow-400 px-5 py-2 rounded-full font-medium transition duration-300 shadow-lg shadow-harit-accent/20"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
