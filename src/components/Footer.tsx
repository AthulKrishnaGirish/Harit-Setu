import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-harit-surface pt-12 pb-6 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold text-harit-accent flex items-center gap-2 mb-4">
                            <span className="text-3xl">🌱</span> Harit Setu
                        </Link>
                        <p className="text-gray-400 max-w-sm">
                            From Backyard to Blockchain — Empowering Farmers with Carbon Credits.
                            Connecting small farmers in India with global corporate ESG markets.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-sm">Platform</h3>
                        <ul className="space-y-3">
                            <li><Link href="/farmer/dashboard" className="text-gray-400 hover:text-harit-accent transition">Farmer Dashboard</Link></li>
                            <li><Link href="/mnc/dashboard" className="text-gray-400 hover:text-harit-accent transition">Corporate Dashboard</Link></li>
                            <li><Link href="/donations" className="text-gray-400 hover:text-harit-accent transition">Support a Farmer</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-sm">Legal</h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-gray-400 hover:text-harit-accent transition">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-harit-accent transition">Terms of Service</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-harit-accent transition">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        Harit Setu © 2026. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                        Developed with <span className="text-green-500">💚</span> by
                        <span className="text-white font-medium ml-1">Meta Squad</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
