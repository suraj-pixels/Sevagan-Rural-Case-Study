

import React, { ReactNode, useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, Mic, ShieldCheck, MapPin, Users, 
  CreditCard, Bell, Search, Volume2, Radio, Smartphone,
  Tractor, Leaf, Globe, Heart, CheckCircle2, AlertCircle, Phone,
  Play, Camera, Coffee, Palette, Type, MousePointer2, Layout,
  MessageSquare, Brain, Footprints, GitBranch, Smile, Frown, Info,
  PenTool, Layers, Clock, XCircle, Lightbulb, Linkedin, Mail
} from 'lucide-react';
import { AnimateOnView, PhoneMockup, SectionHeader, CreativeNavigation, SectionNavigator, AnimatedCounter } from './components/UIComponents';
import { 
  LanguageScreen, VerificationScreen, VoiceListingScreen, 
  SubsidyScreen, GroupBookingScreen, DiscoveryScreen, DashboardScreen 
} from './components/AppScreens';
import { InnovationProps, BarrierProps } from './types';

// --- Helper for Staggered Text ---
const StaggeredText = ({ text, delay = 50 }: { text: string; delay?: number }) => (
  <span className="staggered-text" aria-label={text}>
    {text.split('').map((char, index) => (
      <span key={index} style={{ animationDelay: `${index * delay}ms` }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))}
  </span>
);

// --- Data Constants ---
const BARRIERS: BarrierProps[] = [
  {
    icon: ShieldCheck,
    title: "Trust Barrier",
    quote: "\"I don't know if I will get my tractor back.\"",
    description: "In communities where word-of-mouth is law, digital transactions feel risky. No face, no accountability, no trust.",
    color: "bg-rose-50 text-rose-600"
  },
  {
    icon: Mic,
    title: "Literacy Barrier",
    quote: "\"I can't type. Apps make me feel stupid.\"",
    description: "Text-first interfaces assume literacy and typing skills. 45% of rural India has neither.",
    color: "bg-amber-50 text-amber-600"
  },
  {
    icon: Radio,
    title: "Connectivity Barrier",
    quote: "\"Internet comes and goes like rain.\"",
    description: "While 4G/5G networks are available, access is spotty in certain regions like farm interiors.",
    color: "bg-sky-50 text-sky-600"
  },
  {
    icon: AlertCircle,
    title: "Awareness Barrier",
    quote: "\"I didn't know I was eligible for ₹50,000.\"",
    description: "250+ government subsidy schemes exist, but farmers don't know about them or how to apply.",
    color: "bg-violet-50 text-violet-600"
  }
];

interface ExtendedInnovationProps extends InnovationProps {
  component: ReactNode;
}

const INNOVATIONS: ExtendedInnovationProps[] = [
  {
    id: 1,
    title: "Voice-Driven Language Choice",
    tagline: "Because typing is a learned behavior, but speaking is natural.",
    problem: "English-first apps exclude 600M+ Indians who prefer vernacular languages.",
    solution: "Voice-driven language selection in 8 native scripts with equal visual weight.",
    features: ["Native scripts (Hindi, Tamil)", "Audio confirmation", "Zero-hierarchy layout"],
    color: "bg-emerald-50/50 border-emerald-100",
    component: <LanguageScreen />
  },
  {
    id: 2,
    title: "Trust Through Transparency",
    tagline: "Making the invisible visible.",
    problem: "Complex verification processes and no access to government subsidy information.",
    solution: "Simple, fast government ID verification that connects directly to accessible subsidies and benefits.",
    features: ["e-KYC Verification", "Verified Badges", "Direct Subsidy Access"],
    color: "bg-blue-50/50 border-blue-100",
    component: <VerificationScreen />
  },
  {
    id: 3,
    title: "Voice Listing Creation",
    tagline: "Listing a tractor should be as easy as telling a neighbor.",
    problem: "70% of owners can't type well enough to create listings - they feel locked out.",
    solution: "AI-powered voice wizard converts speech to structured listing data in 5 steps.",
    features: ["Speech-to-Text AI", "Auto-fill Specifications", "Contextual Prompts"],
    color: "bg-purple-50/50 border-purple-100",
    component: <VoiceListingScreen />
  },
  {
    id: 4,
    title: "Proactive Subsidy Alerts",
    tagline: "Turning government data into actionable wealth.",
    problem: "₹50,000cr in subsidies go unclaimed because schemes are too complex.",
    solution: "AI monitors 250+ schemes, alerts users proactively when eligible.",
    features: ["Geo-fenced alerts", "One-tap application", "Simplified terms"],
    color: "bg-amber-50/50 border-amber-100",
    component: <SubsidyScreen />
  },
  {
    id: 5,
    title: "Group Cooperative Booking",
    tagline: "Community power over individual burden.",
    problem: "Expensive services (Drone spraying) are unaffordable for individual small farmers.",
    solution: "Farmers pool together to lower costs. Digital group buying for agriculture.",
    features: ["Split payments", "Neighborhood pooling", "Progress tracking"],
    color: "bg-indigo-50/50 border-indigo-100",
    component: <GroupBookingScreen />
  },
  {
    id: 6,
    title: "Dual Discovery: List + Map Views",
    tagline: "Visualizing local availability.",
    problem: "Some users think in lists (price, ratings), others think spatially (distance).",
    solution: "Toggle between list view and map view. Seeing 'who is near me' builds trust.",
    features: ["Visual proximity", "Price filtering", "Equipment status"],
    color: "bg-teal-50/50 border-teal-100",
    component: <DiscoveryScreen />
  },
  {
    id: 7,
    title: "Dashboard as Command Center",
    tagline: "Everything actionable from one screen.",
    problem: "Complex multi-screen apps overwhelm elderly users - they get lost in navigation.",
    solution: "Single-view dashboard showing upcoming bookings, earnings, and weather.",
    features: ["High contrast cards", "Voice summary", "Emergency SOS"],
    color: "bg-green-50/50 border-green-100",
    component: <DashboardScreen />
  }
];

// FIX: Add a component to animate the progress bars when they scroll into view.
const AnimatedProgressBar = ({ value, delay = 0 }: { value: string; delay?: number }) => {
  const [width, setWidth] = useState('0%');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setWidth(value);
          }, delay);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [value, delay]);

  return (
    <div ref={ref} className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden">
      <div
        className="h-full bg-brand-500"
        style={{ width: width, transition: 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
      ></div>
    </div>
  );
};

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight === 0) return;
      
      const scroll = totalScroll / windowHeight;
      setScrollProgress(scroll);

      // Parallax effect
      const parallaxElements = document.querySelectorAll('.parallax-shape');
      parallaxElements.forEach(el => {
          const speed = parseFloat(el.getAttribute('data-speed') || '0.5');
          const yPos = window.scrollY * speed;
          (el as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPrototype = () => {
    document.getElementById('interactive-prototype')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-stone-50 font-sans selection:bg-brand-200 selection:text-brand-900 overflow-x-hidden relative">
      
      {/* --- 0. Navigation Bar --- */}
      <CreativeNavigation />
      
      {/* --- 0. Section Navigator (Bottom Right Sticky) --- */}
      <SectionNavigator />

      {/* --- 1. Reading Progress Bar --- */}
      <div className="fixed top-0 left-0 h-1.5 bg-brand-600 z-[10000] transition-all duration-100 ease-out" style={{ width: `${scrollProgress * 100}%` }}></div>

      {/* --- 2. Visual Texture (Noise Overlay) --- */}
      <div className="fixed inset-0 pointer-events-none z-[40] opacity-[0.03] mix-blend-overlay">
         <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
         </svg>
      </div>
      
      {/* --- Hero Section --- */}
      <header id="hero" className="relative w-full min-h-screen flex items-center px-6 py-20 bg-[#FDFBF7] overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5 bg-[url('/assets/images/hero_bg.png')] bg-cover bg-center pointer-events-none mix-blend-luminosity">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-100"></div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-50/80 to-transparent pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl mix-blend-multiply parallax-shape" data-speed="0.3"></div>
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-green-100/50 rounded-full blur-3xl mix-blend-multiply parallax-shape" data-speed="0.2"></div>

        <div className="max-w-7xl mx-auto relative z-10 w-full lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Left Column: Text Content */}
          <div className="relative z-10">
            <AnimateOnView delay={0}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 flex items-center justify-center overflow-hidden bg-transparent">
                   <img src="/assets/images/sevagan_logo.png" alt="Logo" className="w-full h-full object-contain" />
                </div>
                <span className="h-px w-12 bg-brand-600"></span>
                <p className="text-brand-700 font-bold tracking-widest text-xs md:text-sm uppercase">Product Design Case Study • Suraj</p>
              </div>
            </AnimateOnView>
            
            <h1 className="text-7xl md:text-9xl font-serif font-bold text-slate-900 tracking-tight mb-8 leading-[0.95]">
              <StaggeredText text="Project " /> <br /> <span className="text-brand-600"><StaggeredText text="Sevagan" delay={60} /></span>
            </h1>

            <AnimateOnView delay={200}>
              <div className="max-w-4xl pl-2 md:pl-0">
                <p className="text-2xl md:text-4xl font-light text-slate-600 leading-snug mb-12">
                  Bridging the <span className="font-serif italic text-slate-900">trust gap</span> between machinery owners and small farmers in rural India through <span className="font-serif italic text-slate-900">voice-first design</span>.
                </p>
              </div>
            </AnimateOnView>

            <AnimateOnView delay={300} className="flex flex-col md:flex-row gap-6 items-start md:items-center mb-16">
              <button 
                onClick={scrollToPrototype}
                className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-full hover:bg-brand-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <span className="font-medium">View Interactive Prototype</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center space-x-4 text-sm text-slate-500 font-medium px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Live Case Study</span>
                </div>
              </div>
            </AnimateOnView>

            {/* --- Project DNA (Metadata Grid) --- */}
            <AnimateOnView delay={400}>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 border-t border-slate-200 pt-8 max-w-4xl">
                  <div className="flex items-start gap-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm text-slate-400"><PenTool size={20}/></div>
                      <div>
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">My Role</h4>
                          <p className="text-slate-900 font-medium">Lead Product Designer</p>
                          <p className="text-xs text-slate-500">Research, UX, UI, Prototyping</p>
                      </div>
                  </div>
                  <div className="flex items-start gap-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm text-slate-400"><Clock size={20}/></div>
                      <div>
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Timeline</h4>
                          <p className="text-slate-900 font-medium">6 Months</p>
                          <p className="text-xs text-slate-500">Discovery to Validation</p>
                      </div>
                  </div>
                  <div className="flex items-start gap-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm text-slate-400"><Layers size={20}/></div>
                      <div>
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tools</h4>
                          <p className="text-slate-900 font-medium">Figma, Illustrator, AI Tools</p>
                      </div>
                  </div>
               </div>
            </AnimateOnView>
          </div>

          {/* Right Column: 3D Phone Mockup (Desktop Only) */}
          <div className="hidden lg:flex justify-center items-center h-full pointer-events-none select-none">
            <div className="relative -mr-24 mt-12">
                
                {/* 1. The Phone */}
                <AnimateOnView delay={500} animationType="phone-3d" className="relative z-10">
                  <div className="[perspective:2000px]">
                    <div className="transition-all duration-1000 ease-out [transform-style:preserve-3d] [transform:rotateY(-25deg)_rotateX(10deg)] hover:[transform:rotateY(-15deg)_rotateX(5deg)]">
                      <PhoneMockup className="h-[650px] w-[325px] opacity-90 shadow-2xl border-slate-800/50">
                         <div className="w-full h-full bg-slate-50 relative overflow-y-auto no-scrollbar">
                           <img 
                             src="/assets/uipages/dashboard_1.png"
                             alt="Sevagan App Dashboard Preview"
                             className="w-full h-auto min-h-full object-cover object-top"
                           />
                         </div>
                      </PhoneMockup>
                    </div>
                  </div>
                </AnimateOnView>

                {/* 2. Farmer Icon (Left) */}
                <AnimateOnView delay={900} className="absolute bottom-12 -left-16 z-20">
                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white/50 flex items-center gap-3 transform hover:scale-110 transition-transform duration-300">
                        <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                            <Users size={28} /> 
                        </div>
                        <div className="text-left">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">User</p>
                            <p className="text-sm font-bold text-slate-900">Farmer</p>
                        </div>
                    </div>
                </AnimateOnView>

                {/* 3. Tractor Icon (Right) */}
                <AnimateOnView delay={1100} className="absolute bottom-32 -right-12 z-0">
                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white/50 flex items-center gap-3 transform hover:scale-110 transition-transform duration-300">
                        <div className="bg-green-100 p-3 rounded-full text-brand-600">
                            <Tractor size={28} />
                        </div>
                        <div className="text-left">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Asset</p>
                            <p className="text-sm font-bold text-slate-900">Tractor</p>
                        </div>
                    </div>
                </AnimateOnView>

            </div>
          </div>
        </div>
      </header>

      {/* --- The Paradox --- */}
      <section id="paradox" className="py-32 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <AnimateOnView>
            <div className="grid md:grid-cols-12 gap-12 items-end mb-24">
                <div className="md:col-span-7">
                    <h3 className="text-5xl md:text-7xl font-bold mb-6 text-slate-900 font-serif">The Paradox</h3>
                    <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light">Two farmers. 2.3 kilometers apart. One has an ₹8L asset sitting idle. The other's crop is dying without it.</p>
                </div>
                <div className="md:col-span-5 pb-2">
                     <div className="w-full h-px bg-slate-200 mb-6"></div>
                     <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">The Disconnect</span>
                        <span className="text-4xl font-serif italic text-red-500">2.3 km</span>
                     </div>
                </div>
            </div>
          </AnimateOnView>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <AnimateOnView delay={200} className="relative group">
              <div className="aspect-[4/5] md:aspect-[3/4] bg-slate-100 rounded-[2.5rem] overflow-hidden relative p-10 flex flex-col justify-end shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
                 <img src="/assets/images/ramesh.png" alt="Ramesh" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 transition-all duration-700" 
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1595121525286-181e19f82423?q=80&w=1000&auto=format&fit=crop";
                    }}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                 
                 <div className="relative z-20 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-xs font-bold uppercase tracking-wider mb-4">Asset Owner</div>
                    <h4 className="text-4xl font-serif font-bold mb-2">Ramesh, 62</h4>
                    <p className="text-white/80 text-lg mb-6 font-light">"My tractor sits in the shed 20 days a month. I'm losing value every hour."</p>
                    <div className="p-4 bg-red-500/20 backdrop-blur-md rounded-2xl border border-red-500/30 flex items-center gap-3">
                       <AlertCircle size={20} className="text-red-400" />
                       <span className="font-medium text-red-100">Result: Asset Depreciation</span>
                    </div>
                 </div>
              </div>
            </AnimateOnView>

            <AnimateOnView delay={400} className="relative group mt-0 md:mt-24">
              <div className="aspect-[4/5] md:aspect-[3/4] bg-slate-100 rounded-[2.5rem] overflow-hidden relative p-10 flex flex-col justify-end shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
                 <img src="/assets/images/priya.png" alt="Priya" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 transition-all duration-700" 
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1617118202318-c10304e9663a?q=80&w=1000&auto=format&fit=crop";
                    }}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                 
                 <div className="relative z-20 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-xs font-bold uppercase tracking-wider mb-4">Small Holder</div>
                    <h4 className="text-4xl font-serif font-bold mb-2">Priya, 45</h4>
                    <p className="text-white/80 text-lg mb-6 font-light">"I need a tractor for just 2 days. Buying one is impossible for me."</p>
                    <div className="p-4 bg-red-500/20 backdrop-blur-md rounded-2xl border border-red-500/30 flex items-center gap-3">
                       <AlertCircle size={20} className="text-red-400" />
                       <span className="font-medium text-red-100">Result: Crop Failure Risk</span>
                    </div>
                 </div>
              </div>
            </AnimateOnView>
          </div>
        </div>
      </section>

      {/* --- The Stakes --- */}
      <section id="stakes" className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="The Stakes" subtitle="This isn't just inefficiency. It's economic violence against the most vulnerable." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: "600M+", label: "Rural Population", sub: "Dependent on agriculture", color: "text-brand-600" },
              { val: "146M", label: "Farmers", sub: "Registered across India", color: "text-brand-600" },
              { val: "40%", label: "Digital Illiteracy", sub: "Excluded from text tools", color: "text-brand-600" },
              { val: "₹50k Cr", label: "Unclaimed Subsidies", sub: "Public funds go unused", color: "text-brand-600" }
            ].map((stat, i) => (
              <AnimateOnView delay={i * 100} key={i}>
                <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <h3 className={`text-6xl font-bold mb-4 ${stat.color} group-hover:scale-110 transition-transform origin-left`}>{stat.val}</h3>
                  <div className="h-1 w-12 bg-slate-100 mb-6 group-hover:w-full transition-all duration-500"></div>
                  <p className="font-bold text-slate-900 text-xl mb-2">{stat.label}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{stat.sub}</p>
                </div>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>

      {/* --- The Barriers --- */}
      <section id="barriers" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="The Barriers" subtitle="Existing apps don't just inconvenience. They actively exclude." />
          
          <div className="grid md:grid-cols-2 gap-8">
            {BARRIERS.map((barrier, i) => (
              <AnimateOnView delay={i * 150} key={i}>
                <div className="flex flex-col p-12 rounded-[2.5rem] bg-slate-50 border border-slate-100 h-full transition-all hover:bg-white hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:border-brand-100 duration-500 group">
                  <div className="flex justify-between items-start mb-8">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${barrier.color} group-hover:scale-110 transition-transform`}>
                        <barrier.icon size={32} />
                    </div>
                    <span className="text-9xl font-bold text-slate-100 -mt-10 -mr-4 select-none group-hover:text-brand-50 transition-colors">
                        {i + 1}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">{barrier.title}</h3>
                  <div className="mb-6 pl-4 border-l-2 border-brand-200">
                    <p className="font-serif italic text-slate-600 text-lg">{barrier.quote}</p>
                  </div>
                  <p className="text-slate-500 leading-relaxed">{barrier.description}</p>
                </div>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>

      {/* --- Into the Villages --- */}
      <section id="research" className="py-32 px-6 bg-stone-100">
        <div className="max-w-7xl mx-auto">
           <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 font-serif">Into the Villages</h2>
                <p className="text-xl text-slate-600 font-light">We didn't design from Bangalore coffee shops. We designed from daily village square conversations.</p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4 border border-slate-200/50">
                  <div className="p-3 bg-green-100 rounded-full text-green-700">
                    <Camera size={20} />
                  </div>
                  <div className="text-sm">
                    <span className="block font-bold text-slate-900">Ethnographic Research</span>
                    <span className="text-slate-500">Field Documentation</span>
                  </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <AnimateOnView delay={100} className="h-80 md:h-96 rounded-[2rem] overflow-hidden relative group">
                  <img src="/assets/images/village_1.png" alt="Village Discussion" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1596392927858-d5c1f9a91009?q=80&w=800&auto=format&fit=crop"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8 text-white">
                      <span className="text-3xl font-bold block mb-1">47</span>
                      <span className="text-sm opacity-80 uppercase tracking-widest">Conversations</span>
                  </div>
              </AnimateOnView>
              
              <AnimateOnView delay={200} className="h-80 md:h-96 rounded-[2rem] overflow-hidden relative group md:-mt-8">
                  <img src="/assets/images/village_2.png" alt="Village Path" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1627389955805-1283d93c9d58?q=80&w=800&auto=format&fit=crop"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8 text-white">
                      <span className="text-3xl font-bold block mb-1">12</span>
                      <span className="text-sm opacity-80 uppercase tracking-widest">Villages</span>
                  </div>
              </AnimateOnView>

              <AnimateOnView delay={300} className="h-80 md:h-96 rounded-[2rem] overflow-hidden relative group">
                  <img src="/assets/images/village_3.png" alt="Women working" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1566938064505-a11a91570b68?q=80&w=800&auto=format&fit=crop"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8 text-white">
                      <span className="text-3xl font-bold block mb-1">6</span>
                      <span className="text-sm opacity-80 uppercase tracking-widest">Weeks On-Site</span>
                  </div>
              </AnimateOnView>
           </div>

           <div className="p-10 bg-white rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                 <span className="text-4xl font-serif">“</span>
              </div>
              <div className="flex-1">
                <p className="text-xl md:text-2xl text-slate-700 font-serif italic leading-relaxed mb-4">
                  Apps are made for city people who type fast. My thumbs are thick from 40 years of farming. I need something that listens.
                </p>
                <p className="text-sm font-bold text-brand-600 uppercase tracking-widest">— Ramesh Kumar, 62 years old • Jaipur District, Rajasthan</p>
              </div>
           </div>
        </div>
      </section>

      {/* --- User Personas (The Digital Divide) --- */}
      <section id="personas" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
           <SectionHeader title="User Personas" subtitle="Understanding the two sides of the marketplace." />
           
           <div className="grid md:grid-cols-2 gap-10">
              {/* Ramesh Persona */}
              <AnimateOnView delay={100}>
                <div className="p-10 rounded-[2.5rem] bg-orange-50 border border-orange-100 h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-10 text-orange-600">
                        <Tractor size={180} />
                    </div>
                    <div className="relative z-10">
                        <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-2 block">The Provider</span>
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">Ramesh</h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-bold text-slate-900 mb-2">Motivation</h4>
                                <p className="text-slate-600">Wants to monetize his ₹8L Tractor asset which sits idle 20 days a month.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-2">Tech Literacy</h4>
                                <p className="text-slate-600">Uses WhatsApp but struggles with typing. Relies on voice notes.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-2">Core Frustration</h4>
                                <p className="text-slate-600">"I don't trust strangers with my machine. What if they damage it?"</p>
                            </div>
                        </div>
                    </div>
                </div>
              </AnimateOnView>

              {/* Priya Persona */}
              <AnimateOnView delay={200}>
                <div className="p-10 rounded-[2.5rem] bg-green-50 border border-green-100 h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-10 text-green-600">
                        <Leaf size={180} />
                    </div>
                    <div className="relative z-10">
                        <span className="text-green-600 font-bold tracking-widest text-xs uppercase mb-2 block">The Seeker</span>
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">Priya</h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-bold text-slate-900 mb-2">Motivation</h4>
                                <p className="text-slate-600">Needs affordable machinery for 2 days during harvest. Cannot buy.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-2">Tech Literacy</h4>
                                <p className="text-slate-600">Has a smartphone but data is limited. Intimidated by English apps.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-2">Core Frustration</h4>
                                <p className="text-slate-600">"Agents charge high commissions. I don't know who has a tractor nearby."</p>
                            </div>
                        </div>
                    </div>
                </div>
              </AnimateOnView>
           </div>
        </div>
      </section>

      {/* --- Empathy Mapping (Ramesh) --- */}
      <section id="empathy" className="py-32 px-6 bg-slate-50 border-y border-slate-200">
         <div className="max-w-7xl mx-auto">
             <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Empathy Map: Ramesh</h2>
                 <p className="text-slate-600">Decoding the unspoken fears and motivations of an asset owner.</p>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                 {/* Quadrant 1: SAYS */}
                 <AnimateOnView delay={0} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-blue-200 transition-all">
                    <div className="flex items-center gap-3 mb-6 text-blue-600">
                        <MessageSquare size={24} />
                        <h3 className="font-bold uppercase tracking-widest text-sm">Says</h3>
                    </div>
                    <ul className="space-y-4">
                        <li className="flex gap-3 text-slate-700 italic">
                           <span className="text-blue-400 font-serif">"</span>
                           I can't trust these online payments. Cash is king.
                        </li>
                        <li className="flex gap-3 text-slate-700 italic">
                           <span className="text-blue-400 font-serif">"</span>
                           My son isn't here to help me type on the phone.
                        </li>
                        <li className="flex gap-3 text-slate-700 italic">
                           <span className="text-blue-400 font-serif">"</span>
                           What if someone takes my tractor and doesn't return?
                        </li>
                    </ul>
                 </AnimateOnView>

                 {/* Quadrant 2: THINKS */}
                 <AnimateOnView delay={100} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-purple-200 transition-all">
                    <div className="flex items-center gap-3 mb-6 text-purple-600">
                        <Brain size={24} />
                        <h3 className="font-bold uppercase tracking-widest text-sm">Thinks</h3>
                    </div>
                    <ul className="space-y-4">
                        <li className="text-slate-700">"Will I look stupid if I can't figure out this app?"</li>
                        <li className="text-slate-700">"Is this government verified? Or just a scam?"</li>
                        <li className="text-slate-700">"I need this extra income for my daughter's wedding."</li>
                    </ul>
                 </AnimateOnView>

                 {/* Quadrant 3: DOES */}
                 <AnimateOnView delay={200} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-green-200 transition-all">
                    <div className="flex items-center gap-3 mb-6 text-green-600">
                        <Footprints size={24} />
                        <h3 className="font-bold uppercase tracking-widest text-sm">Does</h3>
                    </div>
                    <ul className="space-y-4">
                        <li className="text-slate-700">Keeps tractor in the shed 20 days/month rather than risk renting to strangers.</li>
                        <li className="text-slate-700">Asks village elders (Sarpanch) before trying new technology.</li>
                        <li className="text-slate-700">Uses WhatsApp voice notes instead of texting.</li>
                    </ul>
                 </AnimateOnView>

                 {/* Quadrant 4: FEELS */}
                 <AnimateOnView delay={300} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-red-200 transition-all">
                    <div className="flex items-center gap-3 mb-6 text-red-500">
                        <Heart size={24} />
                        <h3 className="font-bold uppercase tracking-widest text-sm">Feels</h3>
                    </div>
                    <ul className="space-y-4">
                        <li className="text-slate-700"><span className="font-bold text-slate-900">Anxiety</span> about financial stability.</li>
                        <li className="text-slate-700"><span className="font-bold text-slate-900">Pride</span> in owning a high-value asset (Tractor).</li>
                        <li className="text-slate-700"><span className="font-bold text-slate-900">Excluded</span> by modern 'English-only' internet.</li>
                    </ul>
                 </AnimateOnView>
             </div>
         </div>
      </section>

      {/* --- The Design Process (Field to Feature) --- */}
      <section id="process" className="py-32 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
           <SectionHeader light title="The Process" subtitle="From muddy fields to high-fidelity prototypes." />
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-20">
              {[
                { phase: "01 Discovery", icon: Search, title: "Immersion", desc: "Lived in 3 villages for 6 weeks. Conducted 40+ shadowing sessions." },
                { phase: "02 Definition", icon: MapPin, title: "Localization", desc: "Identified 8 key dialects and unique agricultural terminologies." },
                { phase: "03 Ideation", icon: Palette, title: "Voice-First", desc: "Prototyped 15 variations of the voice interface to minimize cognitive load." },
                { phase: "04 Validation", icon: CheckCircle2, title: "Field Testing", desc: "Tested with 47 farmers using varying connectivity speeds (2G/4G)." }
              ].map((step, i) => (
                <AnimateOnView delay={i * 150} key={i}>
                    <div className="relative group">
                        {/* Connector Line */}
                        {i !== 3 && <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-slate-800 -ml-4 z-0"></div>}
                        
                        <div className="relative z-10 bg-slate-800 p-8 rounded-[2rem] border border-slate-700 hover:bg-slate-700 hover:border-brand-500 transition-all duration-300">
                           <div className="w-12 h-12 bg-brand-900 rounded-full flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform">
                              <step.icon size={20} />
                           </div>
                           <span className="block text-xs font-bold text-brand-500 uppercase tracking-widest mb-3">{step.phase}</span>
                           <h4 className="text-2xl font-bold mb-3">{step.title}</h4>
                           <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                    </div>
                </AnimateOnView>
              ))}
           </div>
        </div>
      </section>

      {/* --- User Journey Map (The Happy Path) --- */}
      <section id="journey" className="py-32 px-6 bg-white">
         <div className="max-w-7xl mx-auto">
             <SectionHeader title="User Journey Map" subtitle="Mapping the emotional curve from problem to resolution." />
             
             <div className="relative mt-20">
                 {/* Connecting Curve Line (Desktop) */}
                 <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>

                 <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                     {/* Step 1 */}
                     <AnimateOnView delay={0} className="relative z-10">
                         <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                             <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                 <Frown size={24} />
                             </div>
                             <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Trigger</div>
                             <h4 className="text-lg font-bold text-slate-900 mb-2">Crop Risk</h4>
                             <p className="text-sm text-slate-600 mb-4">Priya needs a tractor urgently for harvest but can't find one affordable.</p>
                             <div className="flex items-center gap-2 text-red-500 text-xs font-bold">
                                 <div className="h-1 w-8 bg-red-200 rounded-full overflow-hidden"><div className="h-full w-1/4 bg-red-500"></div></div>
                                 High Anxiety
                             </div>
                         </div>
                     </AnimateOnView>

                     {/* Step 2 */}
                     <AnimateOnView delay={150} className="relative z-10 md:mt-12">
                         <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                             <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                 <Mic size={24} />
                             </div>
                             <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Action</div>
                             <h4 className="text-lg font-bold text-slate-900 mb-2">Voice Search</h4>
                             <p className="text-sm text-slate-600 mb-4">Opens Sevagan, taps mic, and speaks: "Tractor nearby for 2 days".</p>
                             <div className="flex items-center gap-2 text-brand-600 text-xs font-bold">
                                 <div className="h-1 w-8 bg-brand-200 rounded-full overflow-hidden"><div className="h-full w-2/3 bg-brand-500"></div></div>
                                 Relief
                             </div>
                         </div>
                     </AnimateOnView>

                     {/* Step 3 */}
                     <AnimateOnView delay={300} className="relative z-10">
                         <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                 <CheckCircle2 size={24} />
                             </div>
                             <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Decision</div>
                             <h4 className="text-lg font-bold text-slate-900 mb-2">Visual Confirm</h4>
                             <p className="text-sm text-slate-600 mb-4">Sees Ramesh's verified tractor photos and ₹500/hour price tag.</p>
                             <div className="flex items-center gap-2 text-blue-600 text-xs font-bold">
                                 <div className="h-1 w-8 bg-blue-200 rounded-full overflow-hidden"><div className="h-full w-3/4 bg-blue-500"></div></div>
                                 Confidence
                             </div>
                         </div>
                     </AnimateOnView>

                     {/* Step 4 */}
                     <AnimateOnView delay={450} className="relative z-10 md:mt-12">
                         <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                             <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                 <Smile size={24} />
                             </div>
                             <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Result</div>
                             <h4 className="text-lg font-bold text-slate-900 mb-2">Success</h4>
                             <p className="text-sm text-slate-600 mb-4">Booking accepted. Work done. Money transferred from escrow.</p>
                             <div className="flex items-center gap-2 text-green-600 text-xs font-bold">
                                 <div className="h-1 w-8 bg-green-200 rounded-full overflow-hidden"><div className="h-full w-full bg-green-500"></div></div>
                                 Trust
                             </div>
                         </div>
                     </AnimateOnView>
                 </div>
             </div>
         </div>
      </section>

      {/* --- Brand Identity (Logo) --- */}
      <section id="brand" className="py-32 px-6 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Brand Identity" subtitle="A symbol of trust in a trust-deficit market." />
          
          <div className="flex flex-col lg:flex-row items-center gap-16 mt-16">
            {/* Logo Display */}
            <AnimateOnView className="flex-1 flex justify-center items-center bg-stone-50 rounded-[3rem] p-12 lg:p-20 border border-stone-100 relative overflow-hidden w-full h-full">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-70"></div>
                
                {/* Static PNG Logo */}
                <div className="w-64 h-64 drop-shadow-2xl relative z-10 flex items-center justify-center">
                   <img 
                     src="/assets/images/sevagan_logo.png" 
                     alt="Sevagan Logo" 
                     className="w-full h-full object-contain"
                   />
                </div>
            </AnimateOnView>
            
            {/* Content Breakdown */}
            <div className="flex-1 space-y-10">
               {/* 1. The Handshake */}
               <AnimateOnView delay={100} className="flex gap-6">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm text-2xl">🤝</div>
                  <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">The Handshake</h3>
                      <p className="text-slate-600 leading-relaxed">
                         Represents <strong>Collaboration & Trust</strong>. In a market defined by skepticism, the logo puts the human connection first, not the machinery.
                      </p>
                  </div>
               </AnimateOnView>

               {/* 2. The Rays */}
               <AnimateOnView delay={200} className="flex gap-6">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm text-2xl">🔆</div>
                  <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">The Rays</h3>
                      <p className="text-slate-600 leading-relaxed">
                         Symbolize <strong>Service & Reach</strong>. The 5 lines represent the diverse services (Tractors, Drones, Labor, Water, Transport) radiating to every corner of the village.
                      </p>
                  </div>
               </AnimateOnView>

               {/* 3. The Name */}
               <AnimateOnView delay={300} className="flex gap-6">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm text-2xl">🕉️</div>
                  <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">"Sevagan" (The Servant)</h3>
                      <p className="text-slate-600 leading-relaxed">
                         Derived from the root <em>'Seva'</em> (Service). It reframes the asset owner not as a landlord, but as a <strong>community server</strong>, removing feudal stigma.
                      </p>
                  </div>
               </AnimateOnView>
            </div>
          </div>
        </div>
      </section>

      {/* --- Design Challenge --- */}
      <section id="challenge" className="py-40 px-6 bg-[#111] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-900/20 rounded-full blur-[120px]"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <AnimateOnView>
            <h2 className="text-xs md:text-sm font-bold tracking-[0.4em] text-brand-500 uppercase mb-12">The Design Challenge</h2>
            <p className="text-3xl md:text-6xl font-medium leading-tight mb-16 font-serif">
              How do we build a sharing economy platform for people who <br/>
              <span className="text-white/30 line-through decoration-brand-500/50 decoration-2 mx-2">Can't read apps</span>, <br/>
              <span className="text-white/30 line-through decoration-brand-500/50 decoration-2 mx-2">Don't trust strangers</span>, <br/>
              and <span className="text-white/30 line-through decoration-brand-500/50 decoration-2 mx-2">Have unreliable internet</span>?
            </p>
            <div className="inline-flex items-center gap-3 px-10 py-5 rounded-full border border-brand-500/30 bg-brand-900/10 backdrop-blur-sm text-brand-300 hover:bg-brand-900/20 transition-colors">
              <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></span>
              <span className="font-medium tracking-wide">The answer required rethinking the OS.</span>
            </div>
          </AnimateOnView>
        </div>
      </section>

      {/* --- Principles --- */}
      <section id="principles" className="py-32 px-6 bg-[#F4F7F5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
               <div className="sticky top-32">
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Five Principles Born From Soil, Not Silicon Valley</h2>
                  <p className="text-lg text-slate-600 mb-8">Every design decision traces back to these foundational truths observed in the fields.</p>
                  <div className="h-1 w-20 bg-brand-500"></div>
               </div>
            </div>

            <div className="lg:col-span-8 space-y-8">
               {[
                 { title: "Voice-First, Always", desc: "Speak {'>'} Type. Every single interaction starts with a voice prompt. Typing is optional, voice is essential.", icon: Mic },
                 { title: "Vernacular by Default", desc: "Hindi {'>'} English. Native hierarchy, not translated afterthoughts.", icon: Globe },
                 { title: "Massive Touch Targets", desc: "Minimum 60px touch targets for elderly hands used to farm work. High contrast, no tiny text.", icon: Smartphone },
                 { title: "Radical Transparency", desc: "Show everything, hide nothing. Trust is built through visibility. Phone verification, Verified badges.", icon: ShieldCheck },
                 { title: "Community Over Individual", desc: "Features designed for groups. Cooperative buying, neighborhood pooling.", icon: Users }
               ].map((p, i) => (
                 <AnimateOnView delay={i * 100} key={i}>
                   <div className="group flex items-start md:items-center space-x-8 p-8 bg-white rounded-[2rem] shadow-sm hover:shadow-lg transition-all duration-300 border border-transparent hover:border-brand-100">
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-brand-50 group-hover:bg-brand-500 transition-colors duration-500 flex items-center justify-center text-brand-600 group-hover:text-white font-bold text-xl shadow-inner">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-brand-700 transition-colors">{p.title}</h4>
                        <p className="text-slate-600 leading-relaxed">{p.desc}</p>
                      </div>
                   </div>
                 </AnimateOnView>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Information Architecture (Visual Tree) --- */}
      <section id="ia" className="py-32 px-6 bg-white">
         <div className="max-w-7xl mx-auto">
             <SectionHeader title="Information Architecture" subtitle="Restructuring complex navigation into a flattened, voice-accessible tree." />

             <AnimateOnView className="mt-16 p-8 md:p-16 bg-stone-50 rounded-[3rem] border border-stone-100 relative overflow-hidden">
                 <div className="absolute top-0 right-0 opacity-5"><GitBranch size={400} /></div>
                 
                 <div className="relative z-10 flex flex-col items-center">
                     {/* Root Node */}
                     <div className="bg-brand-600 text-white px-8 py-4 rounded-full shadow-xl mb-12 relative">
                         <div className="absolute -bottom-12 left-1/2 w-0.5 h-12 bg-slate-300"></div>
                         <span className="font-bold text-lg flex items-center gap-2"><Mic size={20}/> Voice Command (Root)</span>
                     </div>

                     {/* Level 2 */}
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 w-full max-w-5xl relative">
                         {/* Horizontal Connector */}
                         <div className="absolute -top-12 left-[12.5%] right-[12.5%] h-0.5 bg-slate-300 hidden md:block"></div>
                         <div className="absolute -top-12 left-1/2 h-4 bg-slate-300 hidden md:block"></div>

                         {['Borrow', 'Lend', 'Community', 'Profile'].map((node, i) => (
                             <div key={i} className="flex flex-col items-center relative">
                                 <div className="h-12 w-0.5 bg-slate-300 -mt-12 mb-2 hidden md:block"></div>
                                 <div className="bg-white border border-slate-200 px-6 py-3 rounded-xl shadow-sm font-bold text-slate-800 w-full text-center hover:border-brand-400 transition-colors cursor-default">
                                     {node}
                                 </div>
                                 {/* Level 3 Leaves */}
                                 <div className="mt-4 space-y-2 w-full">
                                     {i === 0 && ['Search', 'Map View', 'Book'].map(sub => <div key={sub} className="text-xs text-slate-500 bg-slate-100/50 px-3 py-1.5 rounded text-center">{sub}</div>)}
                                     {i === 1 && ['List Item', 'Set Price', 'Earnings'].map(sub => <div key={sub} className="text-xs text-slate-500 bg-slate-100/50 px-3 py-1.5 rounded text-center">{sub}</div>)}
                                     {i === 2 && ['Subsidies', 'Pooling', 'Disputes'].map(sub => <div key={sub} className="text-xs text-slate-500 bg-slate-100/50 px-3 py-1.5 rounded text-center">{sub}</div>)}
                                     {i === 3 && ['Language', 'KYC', 'Support'].map(sub => <div key={sub} className="text-xs text-slate-500 bg-slate-100/50 px-3 py-1.5 rounded text-center">{sub}</div>)}
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>
             </AnimateOnView>
         </div>
      </section>

      {/* --- System Architecture --- */}
      <section id="architecture" className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="The System Architecture" subtitle="A linear flow designed for digital novices." />
          
          <div className="relative mt-24">
             {/* Connecting Line */}
             <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-slate-200 hidden md:block"></div>
             
             {[
               { step: "Entry", title: "Voice Language Selection", desc: "Choose language by speaking or tapping native script. Zero English Requirement." },
               { step: "Trust", title: "Multi-Layer Verification", desc: "Aadhaar, Bank, Phone Reference. Build community trust." },
               { step: "Discovery", title: "Voice Search + Proximity", desc: "Speak what you need. Search within 10km radius." },
               { step: "Transaction", title: "Visual Booking + Escrow", desc: "Transparent pricing, automatic escrow protection." },
               { step: "Support", title: "Community + Platform Hybrid", desc: "Dispute resolution by platform + village elder mediation." }
             ].map((item, i) => (
               <AnimateOnView delay={i * 150} key={i} className="relative flex flex-col md:flex-row gap-10 mb-20 last:mb-0 group">
                  <div className="hidden md:flex flex-shrink-0 z-10 bg-white w-14 h-14 rounded-full border-[6px] border-slate-50 items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <div className="w-4 h-4 bg-brand-500 rounded-full"></div>
                  </div>
                  <div className="flex-1 bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 group-hover:border-brand-200 group-hover:shadow-xl group-hover:bg-white transition-all duration-500">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold tracking-widest uppercase text-brand-600 bg-brand-50 px-3 py-1 rounded-full">{item.step}</span>
                        <span className="text-slate-300 font-serif italic">0{i+1}</span>
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600 text-lg leading-relaxed">{item.desc}</p>
                  </div>
               </AnimateOnView>
             ))}
          </div>
        </div>
      </section>

      {/* --- Universal Design Language (Design System) --- */}
      <section id="design" className="py-32 px-6 bg-slate-50 border-y border-slate-200">
         <div className="max-w-7xl mx-auto">
            <SectionHeader title="Universal Design Language" subtitle="Optimized for legibility in bright sunlight and accessibility for aging eyes." />
            
            <div className="grid md:grid-cols-3 gap-10">
                {/* Typography */}
                <AnimateOnView delay={100} className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6 text-slate-900">
                        <Type size={24} className="text-brand-600" />
                        <h3 className="font-bold text-xl">Typography</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <p className="text-4xl font-bold text-slate-900 mb-1">Aa</p>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Inter - UI Elements</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <p className="text-4xl font-serif font-bold text-slate-900 mb-1">Aa</p>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Merriweather - Narrative</p>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed mt-4">
                            Chosen for distinct character shapes and excellent support for complex Indic script ligatures.
                        </p>
                    </div>
                </AnimateOnView>

                {/* Color Palette */}
                <AnimateOnView delay={200} className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6 text-slate-900">
                        <Palette size={24} className="text-brand-600" />
                        <h3 className="font-bold text-xl">High Contrast Palette</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-brand-600 shadow-sm"></div>
                            <div>
                                <p className="font-bold text-slate-900">Sevagan Green</p>
                                <p className="text-xs text-slate-500">#16a34a • Primary Action</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-orange-500 shadow-sm"></div>
                            <div>
                                <p className="font-bold text-slate-900">Harvest Orange</p>
                                <p className="text-xs text-slate-500">#f97316 • Attention</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-slate-900 shadow-sm"></div>
                            <div>
                                <p className="font-bold text-slate-900">Ink Black</p>
                                <p className="text-xs text-slate-500">#0f172a • High Legibility</p>
                            </div>
                        </div>
                    </div>
                </AnimateOnView>

                {/* Accessibility */}
                <AnimateOnView delay={300} className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6 text-slate-900">
                        <MousePointer2 size={24} className="text-brand-600" />
                        <h3 className="font-bold text-xl">Touch Standards</h3>
                    </div>
                    <div className="flex justify-center py-6 mb-4 bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                        <div className="w-16 h-16 bg-brand-200/50 rounded-full flex items-center justify-center border-2 border-brand-400 relative">
                            <div className="absolute -right-12 top-1/2 -translate-y-1/2 text-xs font-mono text-brand-700 font-bold">60px</div>
                            <div className="w-4 h-4 bg-brand-600 rounded-full"></div>
                        </div>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        All interactive elements meet a <strong>60x60px minimum touch target</strong>, exceeding the 44px standard to accommodate rough, calloused hands.
                    </p>
                </AnimateOnView>
            </div>
         </div>
      </section>

      {/* --- 7 Innovations --- */}
      <section id="innovations" className="py-40 px-6 bg-stone-50 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-40">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 mb-8">Seven Innovations</h2>
            <p className="text-2xl text-slate-500 font-light">Each breakthrough was discovered in the field, not the office.</p>
          </div>

          <div className="space-y-48">
            {INNOVATIONS.map((inv, index) => (
              <div key={inv.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-20 lg:gap-32`}>
                
                {/* Text Content */}
                <AnimateOnView className="flex-1 w-full relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider mb-8 shadow-lg">
                    <span>Innovation</span>
                    <span className="text-brand-400">#{inv.id}</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">{inv.title}</h3>
                  <p className="text-xl font-medium text-brand-700 italic mb-10 font-serif border-l-4 border-brand-300 pl-6">{inv.tagline}</p>
                  
                  <div className="grid grid-cols-1 gap-8 mb-10">
                     <div className="flex gap-6 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                        <div className="mt-1 flex-shrink-0 w-10 h-10 bg-red-50 rounded-full flex items-center justify-center"><AlertCircle size={20} className="text-red-500"/></div>
                        <div>
                            <span className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">The Problem</span>
                            <p className="text-slate-700 text-base leading-relaxed">{inv.problem}</p>
                        </div>
                     </div>
                     <div className="flex gap-6 p-6 bg-brand-50/30 rounded-3xl shadow-sm border border-brand-100">
                        <div className="mt-1 flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"><CheckCircle2 size={20} className="text-green-600"/></div>
                        <div>
                            <span className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">The Solution</span>
                            <p className="text-slate-700 text-base leading-relaxed">{inv.solution}</p>
                        </div>
                     </div>
                  </div>

                  <div className={`p-8 rounded-[2rem] ${inv.color}`}>
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">i</span>
                        Key Design Decisions
                    </h4>
                    <ul className="space-y-3">
                        {inv.features.map((feat, k) => (
                            <li key={k} className="text-slate-700 flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                                {feat}
                            </li>
                        ))}
                    </ul>
                  </div>
                </AnimateOnView>

                {/* Mockup with Specific Screen Component */}
                <AnimateOnView animationType="phone-3d" className="flex-1 w-full flex justify-center relative" delay={200}>
                  <div className="absolute -inset-10 bg-gradient-to-tr from-brand-200/30 to-purple-200/30 rounded-full blur-[100px] opacity-60"></div>
                  <div className="w-full relative z-10">
                    {inv.component}
                  </div>
                </AnimateOnView>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE PROTOTYPE SECTION --- */}
      <section id="interactive-prototype" className="py-40 px-6 bg-[#0A0A0A] text-white relative overflow-hidden">
         {/* Decorative Background */}
         <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }}></div>
         </div>

         <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 text-center lg:text-left">
               <AnimateOnView>
                  <div className="inline-block px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 font-bold tracking-widest text-xs uppercase mb-8">
                    Live Demo
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">Experience <br/><span className="text-brand-500">Sevagan</span> Live</h2>
                  <p className="text-xl text-slate-400 leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0">
                    Interact with the actual prototype running on the latest hardware. 
                    Test the voice interactions, navigate the simplified UI, and see how we bridged the digital divide.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6 max-w-md mx-auto lg:mx-0">
                     <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <div className="text-brand-400 font-bold text-lg mb-1">Fluid</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide">Animations</div>
                     </div>
                     <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <div className="text-brand-400 font-bold text-lg mb-1">Voice</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide">Enabled</div>
                     </div>
                  </div>

                  {/* New Tip Section */}
                  <div className="mt-6 max-w-md mx-auto lg:mx-0 p-4 rounded-xl bg-brand-900/40 border border-brand-500/20 flex items-start gap-3 text-left">
                      <div className="mt-1 text-brand-400 flex-shrink-0"><Info size={18} /></div>
                      <p className="text-sm text-slate-300">
                        <span className="text-brand-400 font-bold block mb-1">Explore Everything</span>
                        Use the <span className="text-white font-semibold">Dev Mode</span> feature inside the app to easily access and view any page.
                      </p>
                  </div>
               </AnimateOnView>
            </div>

            <AnimateOnView delay={200} className="flex-1 w-full flex justify-center lg:justify-end">
               <div className="relative origin-center">
                  <PhoneMockup 
                    label="Live Prototype" 
                    src="https://sevaganruralapp.figma.site" 
                    className="h-[700px] w-[350px] md:h-[850px] md:w-[425px]" 
                  />
                  {/* Floating Label 1 */}
                  <div className="absolute -right-24 top-24 bg-white text-slate-900 text-xs font-bold px-5 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] transform rotate-6 hidden md:flex items-center gap-2 z-20 border border-slate-200">
                    <span>Try Scrolling</span>
                    <MousePointer2 size={14} className="fill-current" />
                  </div>

                  {/* Floating Label 2 - Color Fixed for Contrast */}
                  <div className="absolute -right-24 bottom-32 bg-brand-100 text-brand-900 text-xs font-bold px-5 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] transform -rotate-6 hidden md:flex items-center gap-2 z-20 border border-brand-200">
                    <Info size={14} />
                    <span>Use Dev Mode</span>
                  </div>
               </div>
            </AnimateOnView>
         </div>
      </section>

      {/* --- Metrics --- */}
      <section id="impact" className="py-32 px-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Metrics That Matter" subtitle="These numbers represent families fed, children educated, dignity restored." />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             <div className="p-8 bg-stone-50 rounded-[2rem] border border-stone-100">
                <h3 className="text-5xl font-bold text-brand-600 mb-3"><AnimatedCounter value={87} suffix="%" /></h3>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Task Completion</p>
                <p className="text-xs text-slate-500">Up from 12% in pure text apps</p>
             </div>
             <div className="p-8 bg-stone-50 rounded-[2rem] border border-stone-100">
                <h3 className="text-5xl font-bold text-brand-600 mb-3"><AnimatedCounter value={5} suffix="x" /></h3>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Speed Increase</p>
                <p className="text-xs text-slate-500">Voice vs form filling</p>
             </div>
             <div className="p-8 bg-stone-50 rounded-[2rem] border border-stone-100">
                <h3 className="text-5xl font-bold text-brand-600 mb-3"><AnimatedCounter value={12000} prefix="₹" /></h3>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Income Boost</p>
                <p className="text-xs text-slate-500">Monthly avg for owners</p>
             </div>
             <div className="p-8 bg-stone-50 rounded-[2rem] border border-stone-100">
                <h3 className="text-5xl font-bold text-brand-600 mb-3"><AnimatedCounter value={92} suffix="%" /></h3>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Adoption Rate</p>
                <p className="text-xs text-slate-500">Chose vernacular over English</p>
             </div>
          </div>

          <AnimateOnView delay={300}>
            <div className="mt-20 p-10 md:p-16 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-brand-900/40 to-transparent"></div>
                <div className="relative z-10">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6">Usability Testing Results (n=47)</h3>
                    <p className="text-slate-300 max-w-2xl mx-auto text-xl font-serif italic mb-16">"This is the first time I didn't have to ask my son to use the phone for me."</p>
                    
                    <div className="mt-12 max-w-3xl mx-auto space-y-8">
                        {[
                          { label: "Create Listing via Voice", val: "97%" },
                          { label: "Book a Resource", val: "100%" },
                          { label: "Complete e-KYC", val: "89%" }
                        ].map((stat, idx) => (
                          <div key={idx} className="flex items-center gap-6 group">
                               <span className="w-40 text-xs text-right font-bold text-slate-400 uppercase tracking-widest group-hover:text-white transition-colors">{stat.label}</span>
                               {/* FIX: Replaced the static progress bar with the new AnimatedProgressBar component. */}
{/* FIX: The value `stat.val` is a string and should not be called as a function. Changed `stat.val()` to `stat.val`. */}
                               <AnimatedProgressBar value={stat.val} delay={idx * 200} />
                               <span className="w-16 text-xl font-bold text-brand-400">{stat.val}</span>
                          </div>
                        ))}
                    </div>
                </div>
            </div>
          </AnimateOnView>
        </div>
      </section>

      {/* --- 4. Retrospective & Learnings --- */}
      <section id="retrospective" className="py-32 px-6 bg-stone-100">
        <div className="max-w-7xl mx-auto">
           <SectionHeader title="Retrospective" subtitle="Design is never finished. Here is what the process taught me." />
           
           <div className="grid md:grid-cols-2 gap-12">
              {/* Challenges */}
              <AnimateOnView delay={100}>
                 <div className="h-full bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-6">
                        <XCircle size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">What Didn't Work</h3>
                    <ul className="space-y-6">
                       <li className="flex gap-4 items-start">
                          <span className="text-red-400 font-bold">01</span>
                          <p className="text-slate-600"><strong>Complex Onboarding:</strong> My initial V1 had a 5-step signup flow. 70% of users dropped off. I had to strip it down to just "Phone Number + OTP".</p>
                       </li>
                       <li className="flex gap-4 items-start">
                          <span className="text-red-400 font-bold">02</span>
                          <p className="text-slate-600"><strong>Abstract Icons:</strong> Users didn't understand the "Hamburger Menu" or "Gear Icon". I replaced almost all icons with literal text labels or skeuomorphic visuals.</p>
                       </li>
                    </ul>
                 </div>
              </AnimateOnView>

              {/* Learnings */}
              <AnimateOnView delay={200}>
                 <div className="h-full bg-slate-900 p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 rounded-full blur-[80px]"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-brand-900 rounded-full flex items-center justify-center text-brand-400 mb-6">
                            <Lightbulb size={24} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Key Takeaways</h3>
                        <ul className="space-y-6">
                           <li className="flex gap-4 items-start">
                              <span className="text-brand-500 font-bold">01</span>
                              <p className="text-slate-300"><strong>Trust {'>'} Features:</strong> No matter how good the tech is, if they don't trust the person on the other end, they won't use it. Transparency features were mission-critical.</p>
                           </li>
                           <li className="flex gap-4 items-start">
                              <span className="text-brand-500 font-bold">02</span>
                              <p className="text-slate-300"><strong>Constraint Drives Creativity:</strong> Designing for "No Internet" forced me to build a robust SMS-fallback system that actually became a competitive advantage.</p>
                           </li>
                        </ul>
                    </div>
                 </div>
              </AnimateOnView>
           </div>
        </div>
      </section>

      {/* --- Final Thought / Footer --- */}
      <footer id="contact" className="bg-white pt-32 pb-16 px-6 text-slate-900">
        <div className="max-w-5xl mx-auto text-center">
          <AnimateOnView>
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-16 border border-slate-100 shadow-lg">
                <Heart className="text-brand-500 w-10 h-10 fill-current" />
             </div>
             <h2 className="text-4xl md:text-6xl font-bold mb-10 leading-tight font-serif">
               "I started designing an app. <br/> I ended up designing an economic movement."
             </h2>
             <p className="text-slate-500 mb-20 font-light text-xl max-w-2xl mx-auto">
                Technology doesn't have to exclude. Designed for dignity, built for resilience in rural India.
             </p>

             <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <a href="mailto:surajpadala.design@gmail.com" className="px-8 py-4 bg-slate-900 hover:bg-brand-600 text-white rounded-full font-bold tracking-wide transition-all duration-300 shadow-xl hover:-translate-y-1 flex items-center gap-3">
                    <Mail size={16} /> Contact Designer
                </a>
                <a 
                  href="https://www.linkedin.com/in/surajpadala/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white border-2 border-slate-100 hover:border-slate-900 text-slate-900 rounded-full font-bold tracking-wide transition-all duration-300 flex items-center gap-3"
                >
                    <Linkedin size={16} /> LinkedIn Profile
                </a>
             </div>

             <div className="mt-40 pt-10 border-t border-slate-100 text-slate-400 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <span>© 2025 Suraj Padala • Sevagan Case Study</span>
                <span className="flex items-center gap-2">
                  Made with <Heart size={12} className="text-red-400 fill-current" /> for India's Farmers
                </span>
             </div>
          </AnimateOnView>
        </div>
      </footer>

    </div>
  );
}

export default App;
