import React, { ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Search, Palette, BarChart3, Smartphone, List, X, ChevronUp, Mail } from 'lucide-react';

// --- Creative Navigation (Dynamic Island) ---
export const CreativeNavigation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide/Show logic
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Scroll Spy Logic
      const sections = ['process', 'design', 'impact', 'interactive-prototype', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 500) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className={`fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-[9999] transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-32 opacity-0'} w-full max-w-[calc(100%-2rem)] md:w-auto md:max-w-none`}>
       <div className="flex items-center justify-between md:justify-start gap-3 p-2.5 pl-3 bg-[#0F0F0F]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] text-white w-full md:w-auto">
          
          {/* Back to Portfolio (Magnetic) */}
          <a 
            href="https://surajpadala.framer.website/" 
            className="group flex items-center bg-white text-black rounded-full h-9 p-1 pr-1 hover:pr-4 transition-all duration-300 ease-out"
          >
             <div className="w-7 h-7 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 z-10">
                <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
             </div>
             <span className="whitespace-nowrap overflow-hidden max-w-0 opacity-0 group-hover:max-w-[200px] group-hover:opacity-100 group-hover:ml-3 transition-all duration-300 text-[11px] font-bold uppercase tracking-wide delay-75">
                Back to Portfolio
             </span>
          </a>

          <div className="w-px h-4 bg-white/10 mx-1 hidden md:block"></div>

          {/* Navigation Links (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-1">
             {[
               { id: 'process', label: 'Process', icon: Search },
               { id: 'design', label: 'Design', icon: Palette },
               { id: 'impact', label: 'Impact', icon: BarChart3 }
             ].map((item) => (
               <button 
                 key={item.id}
                 onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                 className={`
                   relative px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2
                   ${activeSection === item.id ? 'bg-white/15 text-white shadow-inner' : 'text-white/50 hover:text-white hover:bg-white/5'}
                 `}
               >
                 {activeSection === item.id && <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>}
                 {item.label}
               </button>
             ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button 
                onClick={() => document.getElementById('interactive-prototype')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-9 h-9 bg-brand-600 hover:bg-brand-500 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg shadow-brand-500/30 flex-shrink-0"
                title="View Live Prototype"
            >
                <Smartphone size={16} />
            </button>
            <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-9 h-9 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 flex-shrink-0"
                title="Contact Designer"
            >
                <Mail size={16} />
            </button>
          </div>
       </div>
    </div>
  );
};

// --- Section Navigator (Bottom Right Sticky) ---
export const SectionNavigator = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const [isExpanded, setIsExpanded] = useState(false);

  const sections = [
    { id: 'hero', label: '00. Intro' },
    { id: 'paradox', label: '01. The Paradox' },
    { id: 'stakes', label: '02. The Stakes' },
    { id: 'barriers', label: '03. The Barriers' },
    { id: 'research', label: '04. Into the Villages' },
    { id: 'personas', label: '05. Personas' },
    { id: 'empathy', label: '06. Empathy Map' },
    { id: 'process', label: '07. Process' },
    { id: 'journey', label: '08. User Journey' },
    { id: 'brand', label: '09. Brand Identity' },
    { id: 'challenge', label: '10. Challenge' },
    { id: 'principles', label: '11. Principles' },
    { id: 'ia', label: '12. Information Arch' },
    { id: 'architecture', label: '13. System Arch' },
    { id: 'design', label: '14. Design System' },
    { id: 'innovations', label: '15. Innovations' },
    { id: 'interactive-prototype', label: '16. Prototype' },
    { id: 'impact', label: '17. Metrics' },
    { id: 'retrospective', label: '18. Retrospective' },
    { id: 'contact', label: '19. Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY + window.innerHeight / 2; // Center of screen trigger
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (currentScrollY >= offsetTop && currentScrollY < offsetTop + offsetHeight) {
            setActiveId(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeLabel = sections.find(s => s.id === activeId)?.label || 'Menu';

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      {/* Expanded Menu */}
      <div 
        className={`
          mb-4 bg-white/90 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-2xl overflow-hidden transition-all duration-300 origin-bottom-right w-64
          ${isExpanded ? 'opacity-100 scale-100 translate-y-0 max-h-[60vh]' : 'opacity-0 scale-90 translate-y-10 max-h-0 pointer-events-none'}
        `}
      >
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Jump To Section</span>
           <button onClick={() => setIsExpanded(false)} className="text-slate-400 hover:text-slate-900"><X size={16}/></button>
        </div>
        <div className="overflow-y-auto max-h-[50vh] p-2 no-scrollbar">
           {sections.map((section) => (
             <button
               key={section.id}
               onClick={() => {
                 document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                 setIsExpanded(false);
               }}
               className={`
                 w-full text-left px-4 py-3 rounded-lg text-xs font-medium transition-all flex items-center gap-3
                 ${activeId === section.id 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-600 hover:bg-slate-100'}
               `}
             >
               {activeId === section.id && <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>}
               {section.label}
             </button>
           ))}
        </div>
      </div>

      {/* Trigger Button / Label */}
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="group flex items-center gap-3 pl-5 pr-2 py-2 bg-white/80 backdrop-blur-md border border-slate-200 hover:border-slate-300 shadow-lg hover:shadow-xl rounded-full transition-all duration-300"
      >
        <span className="text-xs font-bold text-slate-900 uppercase tracking-wide tabular-nums">
          {activeLabel}
        </span>
        <div className={`w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
           {isExpanded ? <X size={14} /> : <List size={14} />}
        </div>
      </button>
    </div>
  );
};


// --- AnimateOnView (Upgraded from FadeIn) ---
type AnimateOnViewProps = {
  delay?: number;
  className?: string;
  animationType?: "fade-in-up" | "phone-3d";
  children?: ReactNode;
};
export const AnimateOnView: React.FC<AnimateOnViewProps> = ({ children, delay = 0, className = "", animationType = "fade-in-up" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const animationClasses = {
    'fade-in-up': {
      initial: 'opacity-0 translate-y-10',
      final: 'opacity-100 translate-y-0'
    },
    'phone-3d': {
      initial: 'opacity-0 [transform:perspective(1000px)_scale(0.9)_rotateX(15deg)_rotateY(-10deg)]',
      final: 'opacity-100 [transform:perspective(1000px)_scale(1)_rotateX(0deg)_rotateY(0deg)]'
    }
  };

  const currentAnimation = animationClasses[animationType];

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? currentAnimation.final : currentAnimation.initial
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Animated Counter ---
export const AnimatedCounter = ({ value, prefix = "", suffix = "", className = "" }: { value: number, prefix?: string, suffix?: string, className?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInViewRef = useRef(false);

  useEffect(() => {
      const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting && !isInViewRef.current) {
              isInViewRef.current = true;
              let start = 0;
              const end = value;
              const duration = 2000;
              const startTime = Date.now();

              const animate = () => {
                  const currentTime = Date.now();
                  const progress = Math.min(1, (currentTime - startTime) / duration);
                  const easedProgress = 1 - Math.pow(1 - progress, 4); // easeOutQuart
                  
                  start = Math.floor(easedProgress * end);
                  setCount(start);

                  if (progress < 1) {
                      requestAnimationFrame(animate);
                  } else {
                      setCount(end); // Ensure it ends exactly on the value
                  }
              };
              requestAnimationFrame(animate);
          }
      }, { threshold: 0.5 });

      if (ref.current) {
          observer.observe(ref.current);
      }
      return () => {
        if(ref.current) observer.unobserve(ref.current);
      }
  }, [value]);

  // FIX: Format the number with commas for better readability, especially for large numbers like 12,000.
  return <span ref={ref} className={className}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
}

// --- Phone Mockup (iPhone 16 Pro Max Style) ---
export const PhoneMockup = ({ label = "App Screen", src, children, className = "h-[700px] w-[350px]" }: { label?: string, src?: string, children?: ReactNode, className?: string }) => {
  return (
    <div className="relative mx-auto">
      <div className={`relative mx-auto border-[#1a1a1a] bg-[#1a1a1a] border-[8px] rounded-[3.5rem] shadow-[0_0_0_2px_#333,0_20px_60px_-10px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden ${className}`}>
        
        {/* Side Buttons */}
        <div className="h-[32px] w-[4px] bg-[#2a2a2a] absolute -left-[12px] top-[120px] rounded-l-lg"></div>
        <div className="h-[60px] w-[4px] bg-[#2a2a2a] absolute -left-[12px] top-[170px] rounded-l-lg"></div>
        <div className="h-[60px] w-[4px] bg-[#2a2a2a] absolute -left-[12px] top-[240px] rounded-l-lg"></div>
        <div className="h-[90px] w-[4px] bg-[#2a2a2a] absolute -right-[12px] top-[190px] rounded-r-lg"></div>

        {/* Screen Container */}
        <div className="rounded-[3rem] overflow-hidden w-full h-full bg-black relative flex flex-col border-[4px] border-black">
          
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-50 flex items-center justify-center pointer-events-none">
             <div className="w-2 h-2 rounded-full bg-[#121212]/80 ml-16"></div>
          </div>

          {/* Content Area */}
          {children ? (
            <div className="w-full h-full bg-white relative overflow-hidden">
               {children}
            </div>
          ) : src ? (
            <iframe 
              src={src} 
              className="w-full h-full border-none bg-white"
              title="Interactive Prototype"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          ) : (
            <div className="flex-1 flex flex-col relative bg-white">
               <div className="h-12 w-full bg-white flex justify-between items-center px-8 pt-2">
                  <div className="font-medium text-xs text-gray-900">9:41</div>
                  <div className="flex gap-1.5">
                    <div className="w-4 h-2.5 bg-gray-900 rounded-[1px]"></div>
                    <div className="w-0.5 h-1 bg-gray-900"></div>
                  </div>
               </div>
               
               <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-6 bg-white">
                  <div className="w-20 h-20 rounded-3xl bg-brand-50 text-brand-600 flex items-center justify-center mb-2 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                  </div>
                  <div className="text-center space-y-3 w-full">
                      <h4 className="text-slate-300 font-semibold text-xs tracking-[0.2em] uppercase">{label}</h4>
                      <div className="h-3 bg-slate-100 rounded-full w-3/4 mx-auto"></div>
                      <div className="h-3 bg-slate-100 rounded-full w-1/2 mx-auto"></div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Section Header ---
export const SectionHeader = ({ number, title, subtitle, light = false }: { number?: string, title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-20 md:mb-32 max-w-4xl">
    {number && <span className={`font-bold tracking-widest text-xs uppercase mb-4 block ${light ? 'text-brand-300' : 'text-brand-600'}`}>{number}</span>}
    <h2 className={`text-4xl md:text-6xl font-bold mb-8 leading-tight ${light ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    {subtitle && <p className={`text-xl md:text-2xl leading-relaxed font-light ${light ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
  </div>
);