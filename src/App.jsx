import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'

export default function App() {
  const formRef = useRef()
  const [activeImage, setActiveImage] = useState(null)
  
  // Interactive Form Lifecycle States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Global SDK Initialization Hook
  useEffect(() => {
    emailjs.init('J9LC1_UObR5V7adGr')
  }, [])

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

  const [steps] = useState([
    { num: '01', title: 'Digital Consultation', desc: 'We analyze your concept scale, placement ideas, and design intent via secure messaging.' },
    { num: '02', title: 'The Blueprint Stencil', desc: 'On session day, we perfect the sizing and placement anatomically on your skin.' },
    { num: '03', title: 'Precision Inking', desc: 'Executed with modern, ultra-quiet rotary machines and elite-tier fine line needles.' },
    { num: '04', title: 'Medical Aftercare', desc: 'Application of premium second-skin protective film and a tailored dark-healing protocol.' }
  ])

  const [gallery] = useState([
    { 
      id: 1, 
      tag: 'FINE LINE', 
      dimensions: '15cm // Forearm', 
      label: 'Geometric Alignment',
      url: 'https://images.unsplash.com/photo-1562962690-e4eefb74d6ee?q=80&w=600&auto=format&fit=crop'
    },
    { 
      id: 2, 
      tag: 'BLACK & GREY', 
      dimensions: '22cm // Shoulder', 
      label: 'Chiaroscuro Realism',
      url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop'
    },
    { 
      id: 3, 
      tag: 'MICRO', 
      dimensions: '4cm // Wrist', 
      label: 'Minimalist Typography',
      url: 'https://images.unsplash.com/photo-1611501431323-c9a13919ad3e?q=80&w=600&auto=format&fit=crop'
    },
    { 
      id: 4, 
      tag: 'ABSTRACT', 
      dimensions: '18cm // Calf', 
      label: 'Asymmetric Ink Flow',
      url: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?q=80&w=600&auto=format&fit=crop'
    },
  ])

  // Active EmailJS Routing Pipeline
  const handleBookingSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    const SERVICE_ID = 'service_k9pnwdu'
    const TEMPLATE_ID = 'template_3ylyw5m'
    const PUBLIC_KEY = 'J9LC1_UObR5V7adGr'

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setIsSubmitting(false)
        setIsSuccess(true)
        formRef.current.reset()
      }, (error) => {
        setIsSubmitting(false)
        // Diagnostic updates to expose raw server blocks directly to the UI panel
        setErrorMessage(`Transmission Failed: ${error.text || JSON.stringify(error)}`)
        console.error('EmailJS Execution Error:', error)
      })
  }

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 font-sans antialiased selection:bg-white/10 selection:text-white overflow-x-hidden">
      
      {/* BACKGROUND GRAPHIC ATMOSPHERE */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-zinc-900/40 rounded-full blur-[140px] animate-pulse duration-[8000ms]"></div>
        <div className="absolute top-[40%] right-[-5%] w-[500px] h-[500px] bg-zinc-800/15 rounded-full blur-[160px] animate-bounce duration-[12000ms] opacity-70"></div>
        <div className="absolute bottom-[10%] left-[5%] w-[550px] h-[550px] bg-zinc-990/30 rounded-full blur-[130px] animate-pulse duration-[10000ms]"></div>
      </div>

      {/* FIXED GLASSMORPHISM NAVIGATION */}
      <nav className="sticky top-0 z-50 w-full bg-black/40 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <span className="font-serif text-lg tracking-[0.25em] font-light uppercase text-white whitespace-nowrap">
            AGOTE TATTOO STUDIO
          </span>
          <div className="hidden sm:flex gap-8 text-[11px] font-mono tracking-widest text-zinc-400">
            <a href="#philosophy" className="hover:text-white transition-colors uppercase">Philosophy</a>
            <a href="#gallery" className="hover:text-white transition-colors uppercase">Gallery</a>
            <a href="#services" className="hover:text-white transition-colors uppercase">Modalities</a>
            <a href="#book" className="hover:text-white transition-colors uppercase">Book Session</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-4xl mx-auto px-6 pt-24 pb-28 text-center relative z-10">
        <span className="inline-block text-[10px] font-mono tracking-[0.4em] uppercase text-zinc-500 mb-6">
          // Private Ink Craftsmanship //
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif font-normal tracking-tight text-white mb-8 leading-[1.15]">
          By Appointment Only.<br />
          Built on Black & Grey.
        </h1>
        <div className="w-12 h-[1px] bg-zinc-700 mx-auto mb-8"></div>
        <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto font-light mb-12 tracking-wide">
          Welcome to Agote Tattoo Studio. A minimalist workspace operating strictly through private bookings. We deliver custom, fine-line and high-contrast artwork either inside our secure address or via premium mobile home service.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#book" className="px-8 py-4 bg-white text-black font-mono tracking-widest uppercase text-[10px] font-bold hover:bg-zinc-200 transition-all">
            Request Session
          </a>
          <a href="#gallery" className="px-8 py-4 bg-transparent border border-zinc-800 text-zinc-300 font-mono tracking-widest uppercase text-[10px] hover:bg-zinc-900/50 hover:border-zinc-700 transition-all">
            View Curated Works
          </a>
        </div>
      </header>

      {/* PHOTO ARCHIVE COMPONENT */}
      <section id="gallery" className="max-w-5xl mx-auto px-6 mb-36 scroll-mt-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400">Curated Archive</h2>
          <p className="text-zinc-600 text-xs font-mono mt-1">HEALED AND FRESH FINE-LINE INFRASTRUCTURE — CLICK TO INSPECT</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gallery.map((work) => (
            <div 
              key={work.id} 
              onClick={() => setActiveImage(work)}
              className="group relative border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm overflow-hidden p-3 aspect-[3/4] flex flex-col justify-between transition-all duration-500 hover:border-white/20 cursor-pointer"
            >
              <div className="w-full h-[78%] bg-zinc-950 border border-zinc-900 flex items-center justify-center relative overflow-hidden group-hover:border-zinc-800 transition-colors">
                <img 
                  src={work.url} 
                  alt={work.label} 
                  className="w-full h-full object-cover filter grayscale opacity-60 contrast-125 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <span className="absolute bottom-3 right-3 text-[9px] font-mono bg-black/60 px-2 py-0.5 border border-white/10 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  INSPECT
                </span>
              </div>

              <div className="pt-2">
                <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-zinc-500 mb-1">
                  <span>{work.tag}</span>
                  <span>{work.dimensions}</span>
                </div>
                <h4 className="text-xs font-serif text-zinc-300 group-hover:text-white transition-colors">{work.label}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY DETAIL MODAL */}
      {activeImage && (
        <div 
          onClick={() => setActiveImage(null)} 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex flex-col justify-center items-center p-4"
        >
          <button className="absolute top-6 right-6 text-[10px] font-mono tracking-widest text-zinc-500 hover:text-white uppercase">
            [ Close × ]
          </button>

          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-xl bg-zinc-950 border border-white/10 p-4 shadow-2xl relative"
          >
            <div className="aspect-[3/4] w-full bg-black overflow-hidden border border-zinc-900 mb-4">
              <img 
                src={activeImage.url} 
                alt={activeImage.label} 
                className="w-full h-full object-cover filter grayscale contrast-115"
              />
            </div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-1">
                  Style Strategy // {activeImage.tag}
                </span>
                <h3 className="text-xl font-serif text-white">{activeImage.label}</h3>
              </div>
              <div className="text-right font-mono text-[10px] text-zinc-400 border border-zinc-800 p-2 bg-black">
                {activeImage.dimensions}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BRAND PHILOSOPHY BLOCK */}
      <section id="philosophy" className="max-w-5xl mx-auto px-6 mb-36 scroll-mt-24 relative z-10">
        <div className="bg-white/[0.02] backdrop-blur-md border border-white/[0.06] p-8 md:p-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500">// The Core Philosophy</h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-xl sm:text-2xl font-serif text-zinc-300 font-light leading-relaxed">
              "A tattoo is more than ink on skin; it is an architectural alignment with the body. We provide an intentional, silent space where your concepts are treated like fine art."
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE MODALITIES */}
      <section id="services" className="max-w-5xl mx-auto px-6 mb-36 scroll-mt-24 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400">Available Pathways</h2>
          <div className="w-6 h-[1px] bg-zinc-800 mx-auto mt-2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-white/[0.02] backdrop-blur-md border border-white/[0.06] p-8 md:p-12 flex flex-col justify-between group hover:border-white/10 transition-all duration-300">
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

      {/* SESSION TIMELINE STEPPER */}
      <section className="max-w-5xl mx-auto px-6 mb-36 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400">The Session Experience</h2>
          <p className="text-zinc-600 text-xs font-mono mt-1">WHAT TO EXPECT FROM CONCEPT TO HEALED INK</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="border border-white/[0.04] bg-white/[0.01] backdrop-blur-sm p-6 relative">
              <div className="text-xs font-mono text-zinc-700 mb-4">{step.num}</div>
              <h4 className="text-base font-serif text-white mb-2">{step.title}</h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DYNAMIC BOOKING SYSTEM GATEWAY */}
      <section id="book" className="max-w-2xl mx-auto px-6 mb-36 scroll-mt-24 relative z-10">
        <div className="border border-white/[0.06] bg-white/[0.02] backdrop-blur-md p-8 md:p-12 text-center">
          
          {!isSuccess ? (
            <>
              <h2 className="text-2xl font-serif font-normal text-white mb-3">Consultation Request</h2>
              <p className="text-zinc-500 text-xs font-mono tracking-wide max-w-sm mx-auto mb-10 uppercase">
                Every permanent piece begins with a deliberate dialogue.
              </p>

              <form ref={formRef} onSubmit={handleBookingSubmit} className="space-y-6 text-left">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Service Pathway</label>
                  <select name="service_pathway" required className="w-full bg-zinc-950 border border-zinc-800 rounded-none p-3.5 text-xs text-zinc-300 focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer">
                    <option value="Studio Session">Private Studio Session (In-House)</option>
                    <option value="Home Service">Premium Home Service (Mobile Deployment)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Full Name</label>
                    <input type="text" name="client_name" required placeholder="John Doe" className="w-full bg-zinc-950 border border-zinc-800 rounded-none p-3.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Contact Number</label>
                    <input type="tel" name="client_contact" required placeholder="0917..." className="w-full bg-zinc-950 border border-zinc-800 rounded-none p-3.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">Placement & Conceptual Scale</label>
                  <input type="text" name="concept_details" required placeholder="e.g., Outer forearm, 5-inch fine-line geometric" className="w-full bg-zinc-950 border border-zinc-800 rounded-none p-3.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors" />
                </div>

                {errorMessage && (
                  <p className="text-xs font-mono text-red-500 text-center border border-red-900/30 bg-red-950/20 p-3">{errorMessage}</p>
                )}

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-white text-black font-mono font-bold tracking-widest uppercase text-[10px] hover:bg-zinc-200 transition-all pt-4 disabled:bg-zinc-700 disabled:text-zinc-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'TRANSMITTING DESIGN DATA...' : 'Submit Private Request'}
                </button>
              </form>
            </>
          ) : (
            /* STARK INTERACTIVE CONFIRMATION ARCHITECTURE */
            <div className="py-12">
              <div className="w-8 h-8 border border-white text-white flex items-center justify-center mx-auto mb-6 text-xs font-mono">
                ✓
              </div>
              <h3 className="text-xl font-serif text-white mb-4">Request Successfully Logged</h3>
              <p className="text-zinc-400 text-sm font-light max-w-md mx-auto leading-relaxed mb-8">
                Your anatomical layout choices and structural scale have been securely compiled. Our studio team will review the parameters and get in touch with you via SMS within 24 hours.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="px-6 py-2 border border-zinc-800 text-zinc-400 font-mono text-[9px] tracking-widest uppercase hover:text-white hover:border-zinc-500 transition-colors"
              >
                Submit Another Inquiry
              </button>
            </div>
          )}

        </div>
      </section>

      {/* FOOTER DOCUMENTATION */}
      <footer className="border-t border-zinc-900 py-12 text-center text-[10px] font-mono text-zinc-600 tracking-widest relative z-10">
        <p className="mb-2 uppercase text-zinc-500">AGOTE TATTOO STUDIO // METRO MANILA</p>
        <p className="text-zinc-700">STRICTLY BY APPOINTMENT ONLY. APPARATUS STERILIZED TO MEDICAL STANDARDS. © 2026</p>
      </footer>

    </div>
  )
}