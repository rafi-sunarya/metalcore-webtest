import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gearImg from "../components/img-src/gear.png";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const gearRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(gearRef.current, {
        rotation: 60,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07090d] px-8 text-white"
    >
      <div className="absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-[150px]" />

      <img
        ref={gearRef}
        src={gearImg}
        alt="Industrial Gear"
        className="absolute left-1/2 -bottom-125 z-0 w-250 -translate-x-1/2 opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-orange-400">
          Premium Aluminium & Steel Solutions
        </p>

        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          Engineered Metal Systems
          <br />
          For Modern Architecture
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
          Delivering premium aluminium and steel systems for commercial,
          residential, and industrial applications with precision engineering
          and modern aesthetics.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="rounded-full bg-orange-500 px-8 py-4 font-semibold transition hover:bg-orange-600">
            Explore Products
          </button>

          <button className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:bg-white/10">
            Download Catalogue
          </button>
        </div>
      </div>
    </section>
  );
}