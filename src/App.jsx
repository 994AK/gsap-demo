import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const sectionsRef = useRef([]);
  const shoeRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize ScrollTrigger immediately so layout is calculated correctly
    initScrollAnimation();

    // Preloader Animation
    const tl = gsap.timeline({
      onComplete: () => {
        setLoading(false);
      }
    });

    tl.to('.preloader-text', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
      .to('.preloader-bar-fill', { width: '100%', duration: 1.5, ease: 'power2.inOut' })
      .to('.preloader', { yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.2 });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const initScrollAnimation = () => {
    let sections = gsap.utils.toArray(sectionsRef.current);

    // We attach ScrollTrigger to window so we can debug it
    window.ScrollTrigger = ScrollTrigger;

    // Pin the container and move the slider horizontally based on scroll
    const scrollTween = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none", // IMPORTANT: Must be "none" for containerAnimation
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 0.1, // A small amount of scrub for smooth animation, but not too much for tests
        snap: 1 / (sections.length - 1),
        end: () => "+=" + containerRef.current.offsetWidth,
        onUpdate: (self) => console.log("ST progress:", self.progress) // debug
      }
    });

    // Parallax effects for the shoe
    gsap.to(shoeRef.current, {
      xPercent: 100,
      rotation: -10,
      scale: 1.15,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () => "+=" + containerRef.current.offsetWidth,
        scrub: 0.1,
      }
    });

    // Individual section animations using containerAnimation
    sectionsRef.current.forEach((section, i) => {
      if (i === 0) return; // Skip first section as it's visible initially

      const elements = section.querySelectorAll('.animate-elem');

      gsap.fromTo(elements,
        {
          y: 100,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            containerAnimation: scrollTween,
            start: "left center",
            toggleActions: "play none none reverse",
          }
        }
      );
    });
  };

  const setSectionRef = (el, index) => {
    sectionsRef.current[index] = el;
  };

  return (
    <>
      {/* Preloader */}
      <div className={`preloader fixed inset-0 z-50 bg-black flex flex-col items-center justify-center ${!loading ? 'pointer-events-none' : ''}`}>
        <h1 className="preloader-text text-4xl font-bold text-cyan-400 opacity-0 translate-y-8 tracking-[0.3em] uppercase mb-8">
          Aero<span className="text-purple-500">Flux</span>
        </h1>
        <div className="w-64 h-1 bg-gray-800 rounded overflow-hidden">
          <div className="preloader-bar-fill h-full bg-gradient-to-r from-cyan-400 to-purple-500 w-0"></div>
        </div>
      </div>

      <div className="overflow-hidden bg-black text-white relative">
        {/* Fixed Background */}
        <div
          className="fixed inset-0 z-0 opacity-30 bg-cover bg-center"
        ></div>

        {/* Global Floating Shoe */}
        <div className="fixed top-1/2 left-1/4 max-md:left-1/2 -translate-y-1/2 -translate-x-1/2 z-20 pointer-events-none w-[600px] h-[300px] max-md:w-[350px] max-md:h-[180px] max-md:-translate-y-[80%]">
          <img
            ref={shoeRef}
            src="/assets/shoe.svg"
            alt="Concept Shoe"
            className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(6,182,212,0.5)] max-md:drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          />
        </div>

        {/* Main Scrollytelling Container */}
        <div ref={containerRef} className="h-screen flex w-[500vw] relative z-10">

            {/* Section 1: Intro */}
          <section ref={(el) => setSectionRef(el, 0)} className="w-screen h-screen flex flex-col justify-center items-start px-12 md:px-24 relative max-md:pt-48 flex-shrink-0">
            <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Defy</span> Gravity.
            </h2>
            <p className="text-lg md:text-2xl text-gray-400 max-w-xl leading-relaxed">
              Introducing the AeroFlux conceptual runner. Engineered for the future, designed for the bold. Scroll to experience.
            </p>
            <div className="absolute bottom-12 left-12 md:left-24 flex items-center gap-4 animate-bounce text-cyan-400">
              <span className="uppercase tracking-widest text-xs md:text-sm font-bold">Scroll Down</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </section>

          {/* Section 2: Breathable Mesh */}
          <section ref={(el) => setSectionRef(el, 1)} className="w-screen h-screen flex flex-col justify-center items-end px-12 md:px-24 text-right max-md:pt-48 flex-shrink-0">
            <div className="max-w-xl">
              <h3 className="animate-elem text-xs md:text-sm font-bold tracking-[0.3em] text-purple-500 mb-2">01 / UPPER</h3>
              <h2 className="animate-elem text-4xl md:text-6xl font-black mb-6 uppercase">Adaptive<br/>Quantum Mesh</h2>
              <p className="animate-elem text-base md:text-xl text-gray-400 leading-relaxed border-r-4 border-purple-500 pr-4 md:pr-6">
                Our proprietary woven upper dynamically responds to your foot's temperature, opening micro-vents to provide unprecedented airflow during peak exertion.
              </p>
            </div>
          </section>

          {/* Section 3: Cushioning Midsole */}
          <section ref={(el) => setSectionRef(el, 2)} className="w-screen h-screen flex flex-col justify-center items-start px-12 md:px-24 max-md:pt-48 flex-shrink-0">
            <div className="max-w-xl">
              <h3 className="animate-elem text-xs md:text-sm font-bold tracking-[0.3em] text-cyan-400 mb-2">02 / MIDSOLE</h3>
              <h2 className="animate-elem text-4xl md:text-6xl font-black mb-6 uppercase">Grav-Core<br/>Cushioning</h2>
              <p className="animate-elem text-base md:text-xl text-gray-400 leading-relaxed border-l-4 border-cyan-400 pl-4 md:pl-6">
                Injected with kinetic-responsive foam that hardens on impact for support, and softens on lift-off for explosive energy return. It feels like running on light.
              </p>
            </div>
          </section>

          {/* Section 4: Dynamic Lacing */}
          <section ref={(el) => setSectionRef(el, 3)} className="w-screen h-screen flex flex-col justify-center items-end px-12 md:px-24 text-right max-md:pt-48 flex-shrink-0">
            <div className="max-w-xl">
              <h3 className="animate-elem text-xs md:text-sm font-bold tracking-[0.3em] text-blue-500 mb-2">03 / LOCKDOWN</h3>
              <h2 className="animate-elem text-4xl md:text-6xl font-black mb-6 uppercase">Synapse<br/>Lacing System</h2>
              <p className="animate-elem text-base md:text-xl text-gray-400 leading-relaxed border-r-4 border-blue-500 pr-4 md:pr-6">
                A frictionless tensor web that instantly adapts to the unique topology of your instep. Pull once, locked forever.
              </p>
            </div>
          </section>

          {/* Section 5: CTA */}
          <section ref={(el) => setSectionRef(el, 4)} className="w-screen h-screen flex flex-col justify-center items-center text-center relative max-md:pt-48 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 to-transparent z-0 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col items-center">
              <h2 className="animate-elem text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter">Step Into<br/>Tomorrow</h2>
              <button className="animate-elem group relative px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold text-white uppercase tracking-widest overflow-hidden border border-cyan-500 rounded-none bg-black">
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">Pre-order Now</span>
                <div className="absolute inset-0 h-full w-0 bg-cyan-400 transition-all duration-300 ease-out group-hover:w-full z-0"></div>
              </button>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

export default App;
