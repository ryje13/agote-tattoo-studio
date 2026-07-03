import { useState } from 'react'

export default function App() {
  const [services] = useState([
    {
      id: 1,
      title: 'Private Studio Session',
      location: 'At Our Dedicated Address',
      description: 'Get tattooed in a completely private, strictly sterilized, and controlled environment designed for focus, comfort, and artistic precision.',
      perk: 'Controlled private space'
    },
    {
      id: 2,
      title: 'Elite Home Service',
      location: 'At Your Preferred Space',
      description: 'Premium on-site tattooing brought straight to you. We deploy a fully mobile, sterile setup ensuring professional studio standards in the privacy of your home.',
      perk: 'Maximum convenience & absolute privacy'
    }
  ])

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 font-sans antialiased selection:bg-white/10 selection:text-white overflow-x-hidden">
      
      {/* GLOBAL LINE ACCENT */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

      {/* NAVIGATION */}
      <nav className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center border-b border-zinc-900">
        <span className="font-serif text-xl tracking-[0.25em] font-light uppercase text-white">AGOTE</span>
        <div className="hidden sm:flex gap-8 text-[11px] font-mono tracking-widest text-zinc-400">
          <a href="#services" className="hover:text-white transition-colors uppercase">Services</a>
          <a href="#book" className="hover:text-white transition-colors uppercase">Book Session</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-4xl mx-auto px-6 pt-28 pb-32 text-center relative z-10">
        <span className="inline-block text-[10px] font-mono tracking-[0.4em] uppercase text-zinc-500 mb-6">
          // Private Ink Craftsmanship //
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif font-normal tracking-tight text-white mb-8 leading-[1.15]">
          By Appointment Only.<br />
          Built on Black & Grey.
        </h1>
        <div className="w-12 h-[1px] bg-zinc-700 mx-auto mb-8"></div>
        <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto font-light mb-12 tracking-wide">
          Welcome to Agote. A minimalist tattoo studio operating strictly through private bookings. We deliver custom, fine-line and high-contrast artwork either inside our secure address or via premium mobile home service.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#book" className="px-8 py-4 bg-white text-black font-mono tracking-widest uppercase text-[10px] font-bold hover:bg-zinc-200 transition-all">
            Request Session
          </a>
          <a href="#services" className="px-8 py-4 bg-transparent border border-zinc-800 text-zinc-300 font-mono tracking-widest uppercase text-[10px] hover:bg-zinc-900/50 hover:border-zinc-700 transition-all">
            The Modalities
          </a>
        </div>
      </header>

      {/* SERVICES MODALITIES */}
      <section id="services" className="max-w-5xl mx-auto px-6 mb-36 scroll-mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 border border-zinc-900">
          {services.map((service) => (
            <div key={service.id} className="bg-black p-8 md:p-12 flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 block mb-3 uppercase">{service.location}</span>
                <h3 className="text-2xl font-serif font-normal text-white mb-4 group-hover:text-zinc-300 transition-colors">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-light mb-12">{service.description}</p>
              </div>
              <div className="pt-4 border-t border-zinc-900 text-[11px] font-mono text-zinc-500 flex justify-between items-center">
                <span className="tracking-wide">{service.perk}</span>
                <span className="text-white opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING GATEWAY */}
      <section id="book" className="max-w-2xl mx-auto px-6 mb-36 scroll-mt-12">
        <div className="border border-zinc-900 bg-zinc-950/30 p-8 md:p-12 text-center">
          <h2 className="text-2xl font-serif font-normal text-white mb-3">Consultation Request</h2>
          <p className="text-zinc-500 text-xs font-mono tracking-wide max-w-sm mx-auto mb-10 uppercase">
            Every permanent piece begins with a deliberate dialogue.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-6 text-left">
            <div>
              <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Service Pathway</label>
              <select className="w-full bg-black border border-zinc-800 rounded-none p-3.5 text-xs text-zinc-300 focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer">
                <option>Private Studio Session (In-House)</option>
                <option>Premium Home Service (Mobile Deployment)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-black border border-zinc-800 rounded-none p-3.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors" />
              </div>
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Contact Number</label>
                <input type="tel" placeholder="0917..." className="w-full bg-black border border-zinc-800 rounded-none p-3.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors" />
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Placement & Conceptual Scale</label>
              <input type="text" placeholder="e.g., Outer forearm, 5-inch fine-line geometric" className="w-full bg-black border border-zinc-800 rounded-none p-3.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors" />
            </div>

            <button type="submit" className="w-full py-4 bg-white text-black font-mono font-bold tracking-widest uppercase text-[10px] hover:bg-zinc-200 transition-all pt-4">
              Submit Private Request
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-12 text-center text-[10px] font-mono text-zinc-600 tracking-widest">
        <p className="mb-2 uppercase text-zinc-500">AGOTE TATTOO STUDIO // METRO MANILA</p>
        <p className="text-zinc-700">STRICTLY BY APPOINTMENT ONLY. APPARATUS STERILIZED TO MEDICAL STANDARDS. © 2026</p>
      </footer>

    </div>
  )
}