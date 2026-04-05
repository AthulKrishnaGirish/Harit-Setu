import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-harit-dark/80 bg-gradient-to-b from-harit-dark/70 to-harit-dark z-10" />
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1592982537447-66a9d77e31ed?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight animate-fade-in-up">
            From Backyard to Blockchain
          </h1>
          <p className="mt-4 text-2xl md:text-3xl text-harit-secondary font-light max-w-3xl mx-auto mb-8 animate-fade-in-up animation-delay-100">
            Empowering Farmers with Carbon Credits
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-10 tracking-wide font-medium">
            Every farmer. Every acre. Every language.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200">
            <Link
              href="/login?role=farmer"
              className="bg-harit-primary hover:bg-harit-primary-light text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-var(--color-harit-primary)/50"
            >
              Get Started as Farmer
            </Link>
            <Link
              href="/login?role=mnc"
              className="bg-harit-accent hover:bg-yellow-400 text-harit-dark px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-yellow-400/30"
            >
              Buy Carbon Credits (MNCs)
            </Link>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-harit-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">The Harit Setu Mission</h2>
            <div className="mt-2 w-24 h-1 bg-harit-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "₹84,000 Cr Gap", desc: "Untapped global carbon market gap missing out on smallholders.", icon: "💰" },
              { title: "12 Crore Left Behind", desc: "Small farmers are invisible to traditional corporate ESG buyers.", icon: "👨‍🌾" },
              { title: "High Audit Costs", desc: "Current validation (like Verra) is too expensive for micro-farms.", icon: "📈" },
              { title: "Middlemen Fraud", desc: "Lack of transparency causes massive revenue leakage before reaching farmers.", icon: "⚠️" }
            ].map((item, idx) => (
              <div key={idx} className="bg-harit-dark border border-gray-800 p-8 rounded-2xl hover:border-harit-primary-light transition duration-300 hover:-translate-y-2">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-harit-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How It Works</h2>
            <div className="mt-2 w-24 h-1 bg-harit-accent mx-auto rounded-full" />
            <p className="mt-6 text-gray-400 max-w-2xl mx-auto">Seamless automation from soil data to farmer's bank account.</p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-harit-dark via-harit-primary-light to-harit-dark -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
              {[
                { step: 1, title: "Data Collection", desc: "ISRO satellites & IoT sensors analyze soil CO2 automatically", icon: "🛰️" },
                { step: 2, title: "AI Processing", desc: "Our platform processes data safely avoiding manual errors", icon: "🧠" },
                { step: 3, title: "Blockchain Minting", desc: "Micro-credits securely minted reflecting real impact", icon: "⛓️" },
                { step: 4, title: "MNC Purchase", desc: "Global companies buy credits directly for ESG goals", icon: "🏢" },
                { step: 5, title: "UPI Transfer", desc: "Instant transparent payouts sent directly to the farmer", icon: "💸" }
              ].map((item) => (
                <div key={item.step} className="bg-harit-surface px-6 py-8 rounded-2xl border border-gray-800 text-center relative hover:shadow-2xl hover:shadow-harit-primary/20 transition-all">
                  <div className="w-12 h-12 bg-harit-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto -mt-14 mb-4 border-4 border-harit-dark">
                    {item.step}
                  </div>
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-[17px] font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-24 bg-gradient-to-b from-harit-surface to-harit-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Massive Scale & Opportunity</h2>
              <p className="text-gray-300 text-lg mb-8">
                The voluntary carbon market is exploding, but agriculture is severely underrepresented. Harit Setu solves the micro-audit problem, unlocking this value for rural India.
              </p>

              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 font-bold border border-green-500/20">TAM</div>
                  <div>
                    <h4 className="text-xl font-bold text-white">₹8.5 Lakh Crore</h4>
                    <p className="text-sm text-gray-400">Total Available Market (Global)</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-400 font-bold border border-yellow-500/20">SAM</div>
                  <div>
                    <h4 className="text-xl font-bold text-white">₹50,000 Crore</h4>
                    <p className="text-sm text-gray-400">Serviceable Market (India Agriculture)</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">SOM</div>
                  <div>
                    <h4 className="text-xl font-bold text-white">₹500 Crore</h4>
                    <p className="text-sm text-gray-400">Serviceable Obtainable Market (First 3 Years)</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="md:w-1/2 flex justify-center">
              {/* Concentric Circles Visual */}
              <div className="relative w-80 h-80 flex items-center justify-center">
                <div className="absolute w-full h-full rounded-full border-2 border-green-500/20 bg-green-500/5 flex items-start justify-center pt-8 animate-pulse">
                  <span className="text-green-500/60 font-bold tracking-widest text-sm">TAM</span>
                </div>
                <div className="absolute w-3/4 h-3/4 rounded-full border-2 border-yellow-500/30 bg-yellow-500/10 flex items-start justify-center pt-8">
                  <span className="text-yellow-500/80 font-bold tracking-widest text-sm">SAM</span>
                </div>
                <div className="absolute w-1/2 h-1/2 rounded-full border-2 border-harit-primary bg-harit-primary flex items-center justify-center shadow-[0_0_50px_rgba(11,61,46,0.8)]">
                  <div className="text-center">
                    <span className="text-white font-bold block mb-1 text-sm tracking-wide">SOM</span>
                    <span className="text-white font-black text-xl">₹500 Cr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">Powered by Modern Technology</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Web3 Blockchain", tech: "Smart Contracts", color: "text-blue-400" },
              { name: "Satellite & Sensors", tech: "ISRO API Integration", color: "text-red-400" },
              { name: "Predictive AI", tech: "TensorFlow & Python", color: "text-yellow-400" },
              { name: "FinTech Scale", tech: "UPI Payouts API", color: "text-green-400" }
            ].map((tech, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 p-8 rounded-xl flex flex-col items-center justify-center h-48 hover:bg-gray-800 transition">
                <div className={`text-2xl font-black ${tech.color} mb-3`}>{tech.tech}</div>
                <p className="text-gray-400 text-sm uppercase tracking-widest">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
