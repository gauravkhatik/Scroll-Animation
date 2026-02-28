import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const statsRef = useRef([]);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animation (on load)
      const tl = gsap.timeline();

      tl.from(headlineRef.current.children, {
        y: 80,
        opacity: 0,
        stagger: 0.04,
        duration: 0.9,
        ease: "power3.out",
      });

      tl.from(
        statsRef.current,
        {
          y: 40,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5"
      );

      // Scroll-driven animation: pin the hero and move the car smoothly across the road
      gsap.to(imageRef.current, {
        x: "140vw",
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Slight scale + parallax on the green banner / headline as we scroll
      gsap.to(headlineRef.current, {
        scale: 1.02,
        y: -10,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headline = "WELCOME ITZFIZZ".split("");

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-screen overflow-hidden bg-[#d8d8d8]"
    >
      {/* Road strip */}
      <div className="pointer-events-none absolute top-1/2 left-0 w-full -translate-y-1/2">
        <div className="h-40 md:h-52 bg-[#151515]" />
      </div>

      {/* Green banner + headline, centered horizontally */}
      <div className="pointer-events-none absolute top-1/2 left-0 w-full -translate-y-1/2 flex justify-center">
        <div className="bg-[#2FE86C] px-16 md:px-32 py-6 md:py-10 overflow-hidden">
          <h1
            ref={headlineRef}
            className="whitespace-nowrap text-[3.2rem] md:text-[5rem] font-semibold tracking-[0.25em] text-black flex"
          >
            {headline.map((letter, index) => (
              <span key={index}>{letter === " " ? "\u00A0" : letter}</span>
            ))}
          </h1>
        </div>
      </div>

      {/* Stats cards */}
      <div className="pointer-events-none absolute inset-x-0 top-[10%] flex justify-center gap-6 md:gap-10">
        {[
          { number: "58%", label: "Increase in pick up point use", color: "#E9FF3B" },
          { number: "27%", label: "Increase in pick up point use", color: "#222222", textDark: false },
        ].map((item, i) => (
          <div
            key={i}
            ref={(el) => (statsRef.current[i] = el)}
            className="rounded-[24px] px-8 py-6 shadow-md"
            style={{ backgroundColor: item.color }}
          >
            <p
              className={`text-3xl md:text-4xl font-bold mb-2 ${
                item.textDark === false ? "text-white" : "text-black"
              }`}
            >
              {item.number}
            </p>
            <p
              className={`text-xs md:text-sm font-medium ${
                item.textDark === false ? "text-white" : "text-black"
              }`}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center gap-6 md:gap-10">
        {[
          { number: "23%", label: "Decreased in customer phone calls", color: "#5BC7FF" },
          { number: "40%", label: "Decreased in customer phone calls", color: "#FF7A2F" },
        ].map((item, i) => (
          <div
            key={i + 2}
            ref={(el) => (statsRef.current[i + 2] = el)}
            className="rounded-[24px] px-8 py-6 shadow-md"
            style={{ backgroundColor: item.color }}
          >
            <p className="text-3xl md:text-4xl font-bold mb-2 text-black">
              {item.number}
            </p>
            <p className="text-xs md:text-sm font-medium text-black">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Main car visual driving across the road */}
      <img
        ref={imageRef}
        src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
        alt="Car top view"
        className="pointer-events-none absolute top-1/2 left-[-40%] -translate-y-1/2 w-[420px] md:w-[560px] max-w-none will-change-transform drop-shadow-[0_40px_90px_rgba(0,0,0,0.7)]"
      />
    </section>
  );
};

export default Hero;