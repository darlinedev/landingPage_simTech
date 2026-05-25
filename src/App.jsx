import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Terminal as TerminalIcon, 
  Cpu, 
  Database, 
  Users, 
  Share2, 
  Layers, 
  ArrowRight, 
  Check, 
  Activity, 
  Shield, 
  Sparkles, 
  RefreshCw, 
  Zap, 
  Play, 
  ChevronRight, 
  MousePointer, 
  Lock,
  Menu,
  X
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeTab, setActiveTab] = useState('monthly');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Hero and general layout refs for GSAP context
  const mainRef = useRef(null);
  const heroRef = useRef(null);
  const navbarRef = useRef(null);
  const philosophyRef = useRef(null);
  const protocolRef = useRef(null);

  // 1. Navbar Morphing & Scroll Effects
  useEffect(() => {
    const handleScroll = () => {
      const navbar = navbarRef.current;
      if (!navbar) return;
      if (window.scrollY > 100) {
        navbar.classList.add('bg-deepspace/85', 'backdrop-blur-xl', 'border-white/10', 'py-3');
        navbar.classList.remove('bg-transparent', 'border-transparent', 'py-5');
      } else {
        navbar.classList.add('bg-transparent', 'border-transparent', 'py-5');
        navbar.classList.remove('bg-deepspace/85', 'backdrop-blur-xl', 'border-white/10', 'py-3');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. GSAP Entrance and ScrollTrigger Animations
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero elements entrance animation
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl.fromTo('.hero-subtitle', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
      );
      heroTl.fromTo('.hero-title-part1', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1 }, 
        '-=0.6'
      );
      heroTl.fromTo('.hero-title-part2', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2 }, 
        '-=0.8'
      );
      heroTl.fromTo('.hero-cta-container', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8 }, 
        '-=0.6'
      );

      // Scroll reveal for philosophy manifesto section
      gsap.fromTo('.philosophy-text-1',
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: '.philosophy-text-1',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
      
      gsap.fromTo('.philosophy-text-2',
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2,
          scrollTrigger: {
            trigger: '.philosophy-text-2',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Protocol section sticky scaling effect
      const cards = gsap.utils.toArray('.protocol-card');
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return; // Skip last card
        
        gsap.to(card, {
          scale: 0.9,
          opacity: 0.5,
          filter: 'blur(10px)',
          scrollTrigger: {
            trigger: cards[index + 1],
            start: 'top 85%',
            end: 'top 45%',
            scrub: true,
          }
        });
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen font-sans bg-deepspace text-ghost overflow-hidden">
      {/* Decorative bioluminescent glowing spheres */}
      <div className="glow-spot glow-blue w-[400px] h-[400px] top-[15%] left-[-100px]"></div>
      <div className="glow-spot glow-purple w-[500px] h-[500px] top-[45%] right-[-150px]"></div>
      <div className="glow-spot glow-blue w-[600px] h-[600px] bottom-[10%] left-[-200px]"></div>

      {/* A. NAVBAR — "L'Ile Flottante" */}
      <header className="fixed top-6 left-0 right-0 z-40 px-4 md:px-8">
        <nav 
          ref={navbarRef}
          className="mx-auto max-w-5xl rounded-full border border-transparent bg-transparent py-5 px-6 md:px-10 flex items-center justify-between transition-all duration-500 ease-out"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-plasma to-indigo-400 bg-clip-text text-transparent font-sans">
              SimDash
            </span>
            <div className="hidden md:flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-plasma/20 bg-plasma/5">
              <span className="w-1.5 h-1.5 rounded-full bg-plasma animate-pulse"></span>
              <span className="text-[10px] font-mono tracking-wider text-plasma/85 uppercase">v1.0.0-Beta</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-ghost/70 hover:text-ghost transition-colors interactive-lift">Features</a>
            <a href="#philosophy" className="text-sm font-medium text-ghost/70 hover:text-ghost transition-colors interactive-lift">Manifesto</a>
            <a href="#protocol" className="text-sm font-medium text-ghost/70 hover:text-ghost transition-colors interactive-lift">Workflow</a>
            <a href="#pricing" className="text-sm font-medium text-ghost/70 hover:text-ghost transition-colors interactive-lift">Pricing</a>
          </div>

          <div className="hidden md:block">
            <a 
              href="#pricing"
              className="btn-premium px-6 py-2.5 text-xs text-white bg-plasma/20 border border-plasma/30 hover:border-plasma hover:text-white"
            >
              <span className="bg-slide"></span>
              <span className="relative z-10 flex items-center gap-1.5">
                Request Early Access <ChevronRight size={14} />
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ghost/85 hover:text-ghost focus:outline-none"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-deepspace/95 backdrop-blur-xl p-6 flex flex-col gap-4 shadow-2xl">
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium py-2 border-b border-white/5 hover:text-plasma transition-colors"
            >
              Features
            </a>
            <a 
              href="#philosophy" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium py-2 border-b border-white/5 hover:text-plasma transition-colors"
            >
              Manifesto
            </a>
            <a 
              href="#protocol" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium py-2 border-b border-white/5 hover:text-plasma transition-colors"
            >
              Workflow
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium py-2 border-b border-white/5 hover:text-plasma transition-colors"
            >
              Pricing
            </a>
            <a 
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-premium w-full mt-2 py-3 text-center text-sm text-white bg-plasma"
            >
              <span className="bg-slide"></span>
              <span className="relative z-10">Request Early Access</span>
            </a>
          </div>
        )}
      </header>

      {/* B. SECTION HERO — "Le Plan d'Ouverture" */}
      <section 
        ref={heroRef}
        className="relative h-screen min-h-[700px] flex items-end justify-start px-6 md:px-16 lg:px-24 pb-20 md:pb-28 overflow-hidden"
      >
        {/* Full frame high-fidelity background image (Bioluminescent microscopy aesthetics) */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2070&auto=format&fit=crop"
            alt="Molecular simulation background" 
            className="w-full h-full object-cover opacity-35 scale-105"
          />
          {/* Heavy visual gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-deepspace via-deepspace/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-deepspace via-deepspace/40 to-transparent"></div>
        </div>

        {/* Content stacked bottom-left */}
        <div className="relative z-10 max-w-4xl text-left">
          <div className="hero-subtitle mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plasma/30 bg-plasma/5 backdrop-blur-md opacity-0">
            <Sparkles size={14} className="text-plasma" />
            <span className="text-[11px] font-mono tracking-widest text-plasma uppercase font-semibold">Scientific Web Platform</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-sans tracking-tight text-ghost flex flex-col font-extrabold leading-none mb-6">
            <span className="hero-title-part1 opacity-0">SimDash beyond</span>
            <span className="hero-title-part2 font-serif italic text-plasma mt-2 text-5xl md:text-8xl font-normal tracking-wide opacity-0">
              the command line.
            </span>
          </h1>

          <p className="hero-cta-container opacity-0 text-base md:text-xl text-ghost/75 max-w-2xl font-light leading-relaxed mb-8">
            The scientific web platform that transforms raw molecular simulation outputs 
            into interactive, collaborative dashboards — <strong className="font-semibold text-ghost">without writing a single line of code</strong>.
          </p>

          <div className="hero-cta-container opacity-0 flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="#pricing"
              className="btn-premium w-full sm:w-auto px-8 py-4 text-sm font-semibold text-white bg-plasma"
            >
              <span className="bg-slide"></span>
              <span className="relative z-10 flex items-center justify-center gap-2">
                Request Early Access <ArrowRight size={16} />
              </span>
            </a>
            <a 
              href="#features"
              className="w-full sm:w-auto px-8 py-4 text-sm font-semibold text-ghost/60 hover:text-ghost border border-white/10 hover:border-white/30 rounded-full transition-colors flex items-center justify-center gap-1.5 backdrop-blur-sm"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2">
          <span className="text-[9px] font-mono tracking-widest uppercase text-ghost/45 rotate-90 origin-right translate-y-12">
            Scroll to Explore
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-plasma to-transparent mt-4 animate-bounce"></div>
        </div>
      </section>

      {/* C. FONCTIONNALITES — "Artefacts Fonctionnels Interactifs" */}
      <section id="features" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Interactive Scientific Artefacts
          </h2>
          <p className="text-base md:text-lg text-ghost/60 font-light">
            Engineered to replace slow static pipelines with dynamic, responsive micro-interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1 — "Diagnostic Mixer" (Mélangeur Diagnostique) */}
          <div className="p-8 rounded-[2.5rem] bg-slate-950/40 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-[520px]">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-plasma/10 border border-plasma/20 text-plasma">
                  <Database size={20} />
                </div>
                <div>
                  <span className="text-xs font-mono text-ghost/45 tracking-widest uppercase block">USP 01</span>
                  <h3 className="text-lg font-bold text-ghost leading-none">Universal Drag & Drop</h3>
                </div>
              </div>
              <p className="text-sm text-ghost/70 font-light leading-relaxed mb-6">
                GROMACS, OpenMM, and AMBER trajectories ingestion in seconds. SimDash processes outputs securely in your browser.
              </p>
            </div>

            {/* Diagnostic Mixer Stack - Interactive Interface Mock */}
            <div className="relative h-60 w-full flex items-center justify-center">
              <DiagnosticMixerWidget />
            </div>
            
            <span className="text-[10px] font-mono tracking-wider text-plasma/65 block mt-4 uppercase">
              • Simulated Sandboxed Parsing
            </span>
          </div>

          {/* Card 2 — "Telemetry Typewriter" (Machine a Ecrire Telemetrie) */}
          <div className="p-8 rounded-[2.5rem] bg-slate-950/40 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-[520px]">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-plasma/10 border border-plasma/20 text-plasma">
                  <Activity size={20} />
                </div>
                <div>
                  <span className="text-xs font-mono text-ghost/45 tracking-widest uppercase block">USP 02</span>
                  <h3 className="text-lg font-bold text-ghost leading-none">Automated Telemetry</h3>
                </div>
              </div>
              <p className="text-sm text-ghost/70 font-light leading-relaxed mb-6">
                Real-time computation of RMSD, energies, temperatures, and structural drift. No scripts or external plotters required.
              </p>
            </div>

            {/* Monospace telemetry typewriter mockup */}
            <div className="relative h-60 w-full rounded-2xl bg-black/60 border border-white/5 p-4 flex flex-col font-mono text-[11px] text-emerald-400 overflow-hidden text-left">
              <TelemetryTypewriterWidget />
            </div>

            <span className="text-[10px] font-mono tracking-wider text-plasma/65 block mt-4 uppercase">
              • Direct WebGL Plots Pipeline
            </span>
          </div>

          {/* Card 3 — "Cursor Protocol Scheduler" (Planificateur Protocole Curseur) */}
          <div className="p-8 rounded-[2.5rem] bg-slate-950/40 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-[520px]">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-plasma/10 border border-plasma/20 text-plasma">
                  <Users size={20} />
                </div>
                <div>
                  <span className="text-xs font-mono text-ghost/45 tracking-widest uppercase block">USP 03</span>
                  <h3 className="text-lg font-bold text-ghost leading-none">Team Collaboration</h3>
                </div>
              </div>
              <p className="text-sm text-ghost/70 font-light leading-relaxed mb-6">
                Compare trajectories side-by-side, leave annotations, and share secure links instantly with your entire team.
              </p>
            </div>

            {/* Protocol Scheduler Interactive Mock with Custom Cursor */}
            <div className="relative h-60 w-full rounded-2xl bg-black/40 border border-white/5 p-4 flex flex-col justify-between overflow-hidden">
              <CursorProtocolSchedulerWidget />
            </div>

            <span className="text-[10px] font-mono tracking-wider text-plasma/65 block mt-4 uppercase">
              • Secure Collaborative Multi-user Sync
            </span>
          </div>

        </div>
      </section>

      {/* D. PHILOSOPHY — "Le Manifeste" */}
      <section 
        id="philosophy" 
        className="relative py-32 md:py-48 px-6 bg-slate-950 border-y border-white/5 flex items-center justify-center overflow-hidden"
      >
        {/* Parallax texture background */}
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000"
            alt="Microscopy texture" 
            className="w-full h-full object-cover filter grayscale"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-left flex flex-col gap-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plasma/30 bg-plasma/5 self-start">
            <span className="text-[10px] font-mono tracking-widest text-plasma uppercase font-semibold">The Manifesto</span>
          </div>

          <div className="flex flex-col gap-10">
            <div className="philosophy-text-1 max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-ghost/45 block mb-2">The Common Practice</span>
              <p className="text-lg md:text-2xl text-ghost/60 font-light leading-relaxed">
                Most molecular analysis platforms focus on: forcing researchers to write endless lines of custom Python scripts, debug broken command-line plot configurations, and pass huge static files via USB drives or local network directories.
              </p>
            </div>

            <div className="philosophy-text-2 w-full mt-4 border-t border-white/10 pt-10">
              <span className="text-xs font-mono uppercase tracking-widest text-plasma block mb-2">Our Absolute Focus</span>
              <h3 className="text-3xl md:text-6xl font-serif italic text-plasma leading-tight tracking-wide font-normal">
                "We focus on: <span className="text-ghost not-italic font-sans font-extrabold">instant, beautiful, code-free collaboration</span> that accelerates biological breakthroughs and unlocks science at lightspeed."
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* E. PROTOCOLE — "Archive Empilée Sticky" */}
      <section ref={protocolRef} id="protocol" className="relative py-24 md:py-32 bg-deepspace">
        <div className="text-center max-w-3xl mx-auto mb-20 px-6">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            The Analytical Protocol
          </h2>
          <p className="text-base md:text-lg text-ghost/60 font-light">
            A three-step sequential cycle crafted directly into your secure workspace.
          </p>
        </div>

        {/* Stackable Cards Container */}
        <div className="max-w-5xl mx-auto px-4 flex flex-col gap-16 relative">
          
          {/* Card 1 */}
          <div className="protocol-card sticky top-28 w-full min-h-[380px] rounded-[2.5rem] bg-slate-950/90 border border-white/10 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md">
            <div className="flex-1 text-left">
              <span className="text-xs font-mono tracking-widest text-plasma uppercase block mb-3 font-semibold">Step 01 / Ingestion</span>
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight text-ghost mb-4">
                Drag & Drop Trajectories
              </h3>
              <p className="text-sm md:text-base text-ghost/75 font-light leading-relaxed">
                Drop your raw `.xtc`, `.dcd`, `.xml` or `.nc` outputs directly into your web dashboard. Our local WebAssembly parser decompresses and extracts atoms configurations immediately inside the browser memory. Zero files leave your local device.
              </p>
            </div>
            
            <div className="flex-1 w-full flex justify-center items-center">
              {/* Animation 1: Slowly rotating helical/concentric lines */}
              <RotatingHelixSVG />
            </div>
          </div>

          {/* Card 2 */}
          <div className="protocol-card sticky top-32 w-full min-h-[380px] rounded-[2.5rem] bg-slate-950/90 border border-white/10 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md">
            <div className="flex-1 text-left">
              <span className="text-xs font-mono tracking-widest text-plasma uppercase block mb-3 font-semibold">Step 02 / Diagnostics</span>
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight text-ghost mb-4">
                Automated Analytical Compute
              </h3>
              <p className="text-sm md:text-base text-ghost/75 font-light leading-relaxed">
                SimDash triggers instant parallel calculations to extract thermodynamic variables. View RMSD convergence metrics, molecular radius of gyration, and hydrogen bonds profiles rendered on premium interactive vector curves in milliseconds.
              </p>
            </div>

            <div className="flex-1 w-full flex justify-center items-center">
              {/* Animation 2: Laser scanning point grid */}
              <LaserScannerGridSVG />
            </div>
          </div>

          {/* Card 3 */}
          <div className="protocol-card sticky top-36 w-full min-h-[380px] rounded-[2.5rem] bg-slate-950/90 border border-white/10 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md">
            <div className="flex-1 text-left">
              <span className="text-xs font-mono tracking-widest text-plasma uppercase block mb-3 font-semibold">Step 03 / Synergy</span>
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight text-ghost mb-4">
                Real-Time Academic Sync
              </h3>
              <p className="text-sm md:text-base text-ghost/75 font-light leading-relaxed">
                Unlock collaborative dashboards. Compare multiple ligand-receptor mutation variants side-by-side, highlight crucial configurations with visual 3D pins, and export clean, journal-ready high-resolution graphs for publishing.
              </p>
            </div>

            <div className="flex-1 w-full flex justify-center items-center">
              {/* Animation 3: Heartbeat ECG RMSD waveform */}
              <ECGWaveformSVG />
            </div>
          </div>

        </div>
      </section>

      {/* F. ADHESION / TARIFICATION */}
      <section id="pricing" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-plasma uppercase font-semibold block mb-3">Flexible Plans</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Designed for Scientific Speeds
          </h2>
          <p className="text-base md:text-lg text-ghost/60 font-light">
            Choose a protocol scale that fits your lab or enterprise simulation demands.
          </p>

          {/* Dynamic Switcher */}
          <div className="mt-8 inline-flex items-center gap-1 p-1.5 rounded-full border border-white/10 bg-slate-950/60 backdrop-blur-md">
            <button 
              onClick={() => setActiveTab('monthly')}
              className={`px-4 py-1.5 text-xs font-medium tracking-wide rounded-full transition-all duration-300 ${activeTab === 'monthly' ? 'bg-plasma text-white' : 'text-ghost/60 hover:text-ghost'}`}
            >
              Monthly billing
            </button>
            <button 
              onClick={() => setActiveTab('yearly')}
              className={`px-4 py-1.5 text-xs font-medium tracking-wide rounded-full transition-all duration-300 ${activeTab === 'yearly' ? 'bg-plasma text-white' : 'text-ghost/60 hover:text-ghost'}`}
            >
              Yearly billing <span className="ml-1 text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-1.5 py-0.5 rounded-full uppercase">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Card 1: Academic */}
          <div className="p-8 rounded-[2rem] bg-slate-950/40 border border-white/5 flex flex-col justify-between transition-all duration-300 hover:border-white/10 hover:shadow-xl text-left">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-ghost/45 uppercase block mb-2">Protocol 01</span>
              <h3 className="text-xl font-bold text-ghost mb-2">Academic</h3>
              <p className="text-xs text-ghost/60 font-light leading-relaxed mb-6">
                Perfect for computational PhDs, postdocs and independent researchers.
              </p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-extrabold tracking-tight text-ghost">
                  ${activeTab === 'monthly' ? '0' : '0'}
                </span>
                <span className="text-xs text-ghost/40">/ forever</span>
              </div>

              <div className="w-full h-[1px] bg-white/5 mb-8"></div>

              <ul className="flex flex-col gap-4 text-xs font-light text-ghost/85 mb-8">
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Drag & drop up to 1GB trajectories</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Standard metrics (RMSD, RMSF, Rg)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Single active dashboard export</span>
                </li>
                <li className="flex items-center gap-3 text-ghost/35">
                  <X size={14} />
                  <span>Collaborative team sync</span>
                </li>
              </ul>
            </div>

            <a 
              href="#pricing"
              className="w-full text-center py-3 text-xs font-semibold text-ghost hover:text-white border border-white/10 hover:border-white/30 rounded-full transition-colors backdrop-blur-sm"
            >
              Get Started Free
            </a>
          </div>

          {/* Card 2: Professional (Featured!) */}
          <div className="p-8 rounded-[2rem] bg-gradient-to-b from-plasma/10 to-indigo-950/20 border-2 border-plasma flex flex-col justify-between relative shadow-[0_0_50px_rgba(59,130,246,0.15)] text-left md:scale-105">
            <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full border border-plasma/50 bg-plasma text-[8px] font-mono tracking-widest text-white uppercase font-bold">
              Most Popular
            </div>

            <div>
              <span className="text-[10px] font-mono tracking-widest text-plasma uppercase block mb-2">Protocol 02</span>
              <h3 className="text-xl font-bold text-ghost mb-2">Research Team</h3>
              <p className="text-xs text-plasma/85 font-light leading-relaxed mb-6">
                Tailored for modern biotechnology laboratories and multi-institution collaboration.
              </p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-extrabold tracking-tight text-ghost">
                  ${activeTab === 'monthly' ? '49' : '39'}
                </span>
                <span className="text-xs text-ghost/40">/ user / mo</span>
              </div>

              <div className="w-full h-[1px] bg-plasma/20 mb-8"></div>

              <ul className="flex flex-col gap-4 text-xs font-light text-ghost/85 mb-8">
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Unlimited files up to 20GB size</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Full analytical dashboard suite</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Real-time team annotation & comments</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Compare up to 5 runs side-by-side</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>High-resolution vector plot exports</span>
                </li>
              </ul>
            </div>

            <a 
              href="#pricing"
              className="btn-premium w-full text-center py-3 text-xs font-semibold text-white bg-plasma"
            >
              <span className="bg-slide"></span>
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                Request Early Access <ChevronRight size={14} />
              </span>
            </a>
          </div>

          {/* Card 3: Enterprise */}
          <div className="p-8 rounded-[2rem] bg-slate-950/40 border border-white/5 flex flex-col justify-between transition-all duration-300 hover:border-white/10 hover:shadow-xl text-left">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-ghost/45 uppercase block mb-2">Protocol 03</span>
              <h3 className="text-xl font-bold text-ghost mb-2">Enterprise</h3>
              <p className="text-xs text-ghost/60 font-light leading-relaxed mb-6">
                Engineered for pharmaceutical corporations requiring strict security and massive data storage.
              </p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-extrabold tracking-tight text-ghost">
                  Custom
                </span>
              </div>

              <div className="w-full h-[1px] bg-white/5 mb-8"></div>

              <ul className="flex flex-col gap-4 text-xs font-light text-ghost/85 mb-8">
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>No limits on trajectory file sizes</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Dedicated cloud nodes & local appliances</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>SOC2 Type II security compliance</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Custom parsers & proprietary diagnostics</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={14} className="text-plasma" />
                  <span>Dedicated scientist onboarding</span>
                </li>
              </ul>
            </div>

            <a 
              href="mailto:labs@simdash.com?subject=Enterprise%20Request"
              className="w-full text-center py-3 text-xs font-semibold text-ghost hover:text-white border border-white/10 hover:border-white/30 rounded-full transition-colors backdrop-blur-sm"
            >
              Contact Simulation Labs
            </a>
          </div>

        </div>
      </section>

      {/* G. PIED DE PAGE */}
      <footer className="bg-slate-950 border-t border-white/10 rounded-t-[4rem] pt-20 pb-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-16">
          <div className="flex flex-col gap-4 md:col-span-2">
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-plasma to-indigo-400 bg-clip-text text-transparent">
              SimDash
            </span>
            <p className="text-sm font-light text-ghost/50 max-w-sm leading-relaxed">
              Transforming raw molecular dynamics simulations into beautiful, instantaneous, collaborative dashboards without coding.
            </p>
            {/* Status indicator */}
            <div className="flex items-center gap-2 mt-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400 tracking-widest uppercase">System Operational / All Nodes Syncing</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-ghost/45 mb-4">Platform</h4>
            <div className="flex flex-col gap-2.5 text-xs font-light text-ghost/75">
              <a href="#features" className="hover:text-plasma transition-colors">Features</a>
              <a href="#philosophy" className="hover:text-plasma transition-colors">Manifesto</a>
              <a href="#protocol" className="hover:text-plasma transition-colors">Analytical workflow</a>
              <a href="#pricing" className="hover:text-plasma transition-colors">Flexible Pricing</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-ghost/45 mb-4">Labs & Legal</h4>
            <div className="flex flex-col gap-2.5 text-xs font-light text-ghost/75">
              <a href="#" className="hover:text-plasma transition-colors">Security Sandbox</a>
              <a href="#" className="hover:text-plasma transition-colors">Documentation</a>
              <a href="#" className="hover:text-plasma transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-plasma transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-ghost/35 uppercase tracking-wider">
          <span>&copy; 2026 SimDash Inc. All research rights reserved.</span>
          <span>Designed with high bio-fidelity.</span>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// CUSTOM SUB-COMPONENTS & INTERACTIVE PLOTS
// ==========================================

// Card 1 — "Diagnostic Mixer" Cycling Component
function DiagnosticMixerWidget() {
  const [items, setItems] = useState([
    { id: '1', name: 'prod_md_water_310K.xtc', size: '1.2 GB', type: 'GROMACS', progress: '100%', color: 'border-plasma' },
    { id: '2', name: 'receptor_ligand_solv.xml', size: '340 MB', type: 'OpenMM', progress: '85%', color: 'border-indigo-500/50' },
    { id: '3', name: 'nucleosome_core.nc', size: '4.5 GB', type: 'AMBER', progress: '100%', color: 'border-purple-500/50' },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setItems((prevItems) => {
        const next = [...prevItems];
        const last = next.pop();
        next.unshift(last);
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[180px] flex flex-col items-center">
      {items.map((item, index) => {
        // Compute classes based on index to create stacked visual effect
        let scale = 1 - index * 0.08;
        let opacity = 1 - index * 0.35;
        let zIndex = 30 - index * 10;
        let yTranslation = index * 26;

        return (
          <div 
            key={item.id}
            className={`absolute w-full max-w-[280px] rounded-2xl bg-slate-900 border ${item.color} p-4 shadow-xl text-left transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
            style={{
              transform: `translateY(${yTranslation}px) scale(${scale})`,
              opacity: opacity,
              zIndex: zIndex
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold text-plasma bg-plasma/10 border border-plasma/25 px-2 py-0.5 rounded-full uppercase">
                {item.type}
              </span>
              <span className="text-[10px] font-mono text-ghost/45">{item.size}</span>
            </div>
            
            <h4 className="text-xs font-mono text-ghost truncate font-medium mb-3">
              {item.name}
            </h4>

            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 h-1.5 bg-black/50 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-plasma to-indigo-400 rounded-full transition-all duration-1000"
                  style={{ width: item.progress }}
                ></div>
              </div>
              <span className="text-[10px] font-mono text-ghost/60 w-8 text-right">
                {item.progress}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Card 2 — "Telemetry Typewriter" Stream Component
function TelemetryTypewriterWidget() {
  const [logs, setLogs] = useState([]);
  const [currentLine, setCurrentLine] = useState('');
  const [logIndex, setLogIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const rawLogs = [
    '[info] Initiating structural parse...',
    '[info] Safe WebAssembly sandbox mounted.',
    '[data] Loaded 4,821 molecular entities.',
    '[calc] Computing dynamic RMSD timeline...',
    '[calc] RMSF standard deviation converging.',
    '[plot] Energy fluctuation curve deployed.',
    '[done] Dashboard generated successfully!'
  ];

  useEffect(() => {
    if (logIndex < rawLogs.length) {
      if (charIndex < rawLogs[logIndex].length) {
        const charTimer = setTimeout(() => {
          setCurrentLine((prev) => prev + rawLogs[logIndex][charIndex]);
          setCharIndex((prev) => prev + 1);
        }, 30);
        return () => clearTimeout(charTimer);
      } else {
        const nextLineTimer = setTimeout(() => {
          setLogs((prev) => [...prev, currentLine].slice(-4));
          setCurrentLine('');
          setCharIndex(0);
          setLogIndex((prev) => prev + 1);
        }, 600);
        return () => clearTimeout(nextLineTimer);
      }
    } else {
      const resetTimer = setTimeout(() => {
        setLogs([]);
        setCurrentLine('');
        setLogIndex(0);
        setCharIndex(0);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }
  }, [logIndex, charIndex]);

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-plasma opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-plasma"></span>
          </span>
          <span className="text-[9px] font-mono tracking-widest text-ghost/50 uppercase">Live Pipeline Stream</span>
        </div>
        <span className="text-[9px] font-mono text-plasma font-semibold">100 fps</span>
      </div>

      <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
        {logs.map((log, index) => {
          let isDone = log.includes('[done]');
          let isCalc = log.includes('[calc]');
          let colorClass = isDone ? 'text-indigo-400' : isCalc ? 'text-plasma' : 'text-ghost/60';
          return (
            <div key={index} className={`truncate ${colorClass}`}>
              {log}
            </div>
          );
        })}
        {logIndex < rawLogs.length && (
          <div className="text-emerald-400 flex items-center">
            <span>{currentLine}</span>
            <span className="w-1.5 h-3 bg-plasma ml-1 animate-pulse"></span>
          </div>
        )}
      </div>

      <div className="border-t border-white/5 pt-2 mt-2 flex items-center justify-between text-[9px] text-ghost/35">
        <span>GROMACS Engine: v2026.3</span>
        <span>RMSD: 0.144 nm</span>
      </div>
    </div>
  );
}

// Card 3 — "Cursor Protocol Scheduler" Widget Component
function CursorProtocolSchedulerWidget() {
  const [step, setStep] = useState(0); // 0: Idle, 1: Move to comparison cell, 2: Select run, 3: Deploy dashboard
  const cursorRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const cycle = setInterval(() => {
      // Step sequence
      setStep(1);
      setTimeout(() => setStep(2), 2000);
      setTimeout(() => setStep(3), 3500);
      setTimeout(() => setStep(0), 6500);
    }, 7500);

    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between">
      {/* Dynamic Cursor Simulation */}
      <div 
        ref={cursorRef}
        className="absolute z-20 pointer-events-none transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
        style={{
          left: step === 0 ? '10%' : step === 1 ? '40%' : step === 2 ? '40%' : '80%',
          top: step === 0 ? '80%' : step === 1 ? '40%' : step === 2 ? '40%' : '20%',
          transform: `scale(${step === 2 ? 0.85 : 1})`,
        }}
      >
        <MousePointer size={18} className="text-plasma fill-plasma drop-shadow-xl animate-bounce" />
      </div>

      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
        <span className="text-[9px] font-mono tracking-widest text-ghost/50 uppercase">Synergy Matrix</span>
        <span className="text-[9px] font-mono text-plasma/75 font-semibold">2 Co-workers online</span>
      </div>

      <div className="flex-1 grid grid-cols-3 gap-2 py-2">
        <div className="border border-white/5 rounded-xl p-2 bg-slate-950/80 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-ghost/45">RUN #102</span>
          <span className="text-xs font-bold text-emerald-400">0.12 nm</span>
        </div>
        <div 
          className={`border rounded-xl p-2 flex flex-col justify-between transition-all duration-300 ${
            step >= 2 ? 'border-plasma bg-plasma/10 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'border-white/5 bg-slate-950/80'
          }`}
        >
          <span className="text-[9px] font-mono text-ghost/45">RUN #103</span>
          <span className="text-xs font-bold text-plasma">0.19 nm</span>
        </div>
        <div className="border border-white/5 rounded-xl p-2 bg-slate-950/80 flex flex-col justify-between opacity-50">
          <span className="text-[9px] font-mono text-ghost/45">RUN #104</span>
          <span className="text-xs font-bold text-indigo-400">Pending</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-3">
        <span className="text-[9px] font-mono text-ghost/45 uppercase tracking-wide">
          {step === 3 ? '🎉 Active dashboard created!' : 'Waiting for sync...'}
        </span>
        <button 
          ref={triggerRef}
          className={`px-3 py-1.5 rounded-full text-[9px] font-bold font-mono tracking-wider transition-all duration-300 ${
            step === 3 ? 'bg-plasma text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-white/5 text-ghost/50 border border-white/10'
          }`}
        >
          {step === 3 ? 'SHARE LINK' : 'SELECT RUN'}
        </button>
      </div>
    </div>
  );
}

// Protocol Animation 1: Slowly rotating helical/concentric lines
function RotatingHelixSVG() {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg 
        viewBox="0 0 100 100" 
        className="w-40 h-40 animate-[spin_24s_linear_infinite]"
      >
        <circle 
          cx="50" 
          cy="50" 
          r="45" 
          fill="none" 
          stroke="#3B82F6" 
          strokeWidth="0.5" 
          strokeDasharray="4 8"
          className="opacity-40" 
        />
        <circle 
          cx="50" 
          cy="50" 
          r="35" 
          fill="none" 
          stroke="#7B61FF" 
          strokeWidth="0.75" 
          strokeDasharray="12 4"
          className="opacity-60" 
        />
        <circle 
          cx="50" 
          cy="50" 
          r="25" 
          fill="none" 
          stroke="#3B82F6" 
          strokeWidth="1.5" 
          strokeDasharray="1 6"
        />
        
        {/* Helper dots mimicking molecular geometry */}
        <circle cx="50" cy="5" r="3" fill="#3B82F6" className="animate-pulse" />
        <circle cx="50" cy="95" r="3" fill="#3B82F6" className="animate-pulse" />
        <circle cx="15" cy="50" r="2.5" fill="#7B61FF" />
        <circle cx="85" cy="50" r="2.5" fill="#7B61FF" />
      </svg>
      {/* Central DNA or Atom Node structure */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border border-plasma/30 bg-plasma/5 flex items-center justify-center backdrop-blur-sm">
          <Cpu className="text-plasma w-5 h-5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

// Protocol Animation 2: Laser scanning point grid
function LaserScannerGridSVG() {
  return (
    <div className="relative w-64 h-40 rounded-2xl border border-white/5 bg-black/40 overflow-hidden flex flex-col justify-center">
      {/* Dot matrix grid */}
      <div className="absolute inset-0 grid-mesh opacity-70"></div>
      
      {/* Molecular mock graph connections */}
      <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 200 120">
        <path d="M 30 20 L 70 50 L 120 30 L 170 80 M 70 50 L 100 90 L 170 80" fill="none" stroke="#7B61FF" strokeWidth="0.75" />
        <circle cx="30" cy="20" r="3.5" fill="#3B82F6" />
        <circle cx="70" cy="50" r="3.5" fill="#7B61FF" />
        <circle cx="120" cy="30" r="3.5" fill="#3B82F6" />
        <circle cx="170" cy="80" r="3.5" fill="#3B82F6" />
        <circle cx="100" cy="90" r="3.5" fill="#7B61FF" />
      </svg>
      
      {/* Interactive scanning laser bar */}
      <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-plasma to-transparent shadow-[0_0_12px_rgba(59,130,246,0.8)] absolute top-0 left-0 right-0 animate-[laserScan_4s_linear_infinite]"></div>

      {/* Styled animation keyframe inline helper */}
      <style>{`
        @keyframes laserScan {
          0% { top: 0%; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// Protocol Animation 3: Heartbeat ECG RMSD waveform
function ECGWaveformSVG() {
  return (
    <div className="relative w-64 h-40 rounded-2xl border border-white/5 bg-black/40 overflow-hidden flex items-center justify-center">
      {/* Waveform graphic */}
      <svg className="w-full h-full px-2" viewBox="0 0 200 100">
        {/* Static guidelines */}
        <line x1="0" y1="50" x2="200" y2="50" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.5" />
        
        {/* Pulsating stroke curve */}
        <path 
          d="M 0 50 Q 25 50 40 50 L 50 15 L 60 85 L 70 42 L 80 58 L 90 50 H 120 L 130 30 L 140 70 L 150 48 L 160 52 L 170 50 H 200" 
          fill="none" 
          stroke="url(#gradient-plasma)" 
          strokeWidth="1.5" 
          strokeDasharray="400"
          strokeDashoffset="400"
          className="animate-[drawCurve_6s_linear_infinite]"
        />

        <defs>
          <linearGradient id="gradient-plasma" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#7B61FF" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Pulse dot tracking coordinates */}
      <div className="absolute w-2 h-2 rounded-full bg-plasma shadow-[0_0_8px_#3B82F6] animate-[pulseTrack_6s_linear_infinite] pointer-events-none"></div>

      <style>{`
        @keyframes drawCurve {
          0% { stroke-dashoffset: 400; }
          70% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes pulseTrack {
          0% { left: 4%; top: 48%; opacity: 0; }
          5% { opacity: 1; }
          25% { left: 24%; top: 15%; }
          30% { left: 29%; top: 83%; }
          35% { left: 34%; top: 42%; }
          40% { left: 39%; top: 58%; }
          45% { left: 44%; top: 48%; }
          60% { left: 60%; top: 29%; }
          65% { left: 65%; top: 69%; }
          70% { left: 70%; top: 48%; opacity: 1; }
          75% { left: 75%; top: 49%; opacity: 0; }
          100% { left: 96%; top: 49%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
