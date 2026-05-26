import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../Navbar";
import Footer from "../Footer";

const industries = [
  {
    title: "Manufacturing",
    desc: "Metal systems for production lines, conveyor structures, machine frames, and factory equipment.",
    image: "/applications/manufacturing.jpg",
  },
  {
    title: "Construction",
    desc: "Aluminium and steel solutions for structural supports, building frames, facade, and architectural systems.",
    image: "/applications/construction.jpg",
  },
  {
    title: "Automotive",
    desc: "Precision metal and gear components for mobility, transport systems, and mechanical assemblies.",
    image: "/applications/automotive.jpg",
  },
  {
    title: "Interior & Furniture",
    desc: "Clean aluminium systems for partitions, furniture frames, decorative panels, and modern interior details.",
    image: "/applications/interior.jpg",
  },
  {
    title: "Mechanical Engineering",
    desc: "Gear transmission, motion systems, brackets, and custom components for mechanical applications.",
    image: "/applications/mechanical.jpg",
  },
];

export default function ApplicationsPage() {
  const [activeIndustry, setActiveIndustry] = useState(null);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#07090d] px-8 pt-36 pb-20 text-white">
        <section className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
            Applications
          </p>

          <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
            Engineered for Real-World Industries
          </h1>

          <p className="mt-6 max-w-2xl text-gray-400">
            Explore how our aluminium, steel, and precision gear systems support
            industrial, architectural, and mechanical needs.
          </p>

          <div className="mt-16 flex flex-wrap gap-6">
            {industries.map((industry, index) => {
              const isActive = activeIndustry === index;

              return (
                <motion.button
                  key={industry.title}
                  layout
                  onClick={() => setActiveIndustry(index)}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left shadow-2xl transition ${
                    isActive
                      ? "h-[430px] w-[430px] border-orange-500/70"
                      : "h-[430px] w-[210px] hover:border-orange-400/50"
                  }`}
                >
                  <img
                    src={industry.image}
                    alt={industry.title}
                    className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
                      isActive
                        ? "opacity-80 scale-100"
                        : "opacity-45 scale-110 group-hover:opacity-60"
                    }`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {!isActive && (
                    <div className="absolute inset-x-0 bottom-0 translate-y-8 p-6 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <h3 className="text-2xl font-bold">{industry.title}</h3>
                    </div>
                  )}

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="absolute inset-x-0 bottom-0 p-8"
                    >
                      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-orange-400">
                        0{index + 1} / Industry
                      </p>

                      <h3 className="text-4xl font-bold">{industry.title}</h3>

                      <p className="mt-4 text-gray-300">{industry.desc}</p>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <button className="rounded-full bg-orange-500 px-8 py-4 font-semibold transition hover:bg-orange-600">
              Explore Industries
            </button>

            <button className="rounded-full border border-white/15 px-8 py-4 font-semibold transition hover:bg-white/10">
              Request Consultation
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
