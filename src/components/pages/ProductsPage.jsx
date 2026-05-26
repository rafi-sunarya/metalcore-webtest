import Navbar from "../Navbar";
import Footer from "../Footer";
import { useState } from "react";
import { motion } from "framer-motion";

const categories = [
  { name: "Aluminium Profiles", image: "/products/aluminium-profile.png" },
  { name: "Steel Components", image: "/products/steel-plate.jpg" },
  { name: "Gear Systems", image: "/products/spur-gear.png" },
  { name: "Structural Parts", image: "/products/support-beam.jpg" },
];

const productsData = {
  "Aluminium Profiles": [
    { name: "Sliding Window Frame", image: "/products/sliding-window.jpg" },
    { name: "Curtain Wall System", image: "/products/curtain-wall.jpg" },
    { name: "Door Frame Profile", image: "/products/door-frame.jpg" },
  ],
  "Steel Components": [
    { name: "Industrial Steel Plate", image: "/products/steel-plate.jpg" },
    { name: "Support Bracket", image: "/products/bracket.jpg" },
    { name: "Steel Connector", image: "/products/connector.jpg" },
  ],
  "Gear Systems": [
    { name: "Helical Gear", image: "/products/helical-gear.jpg" },
    { name: "Spur Gear", image: "/products/spur-gear.png" },
    { name: "Precision Gear Set", image: "/products/gear-set.jpg" },
  ],
  "Structural Parts": [
    { name: "Support Beam", image: "/products/support-beam.jpg" },
    { name: "Base Plate", image: "/products/base-plate.jpg" },
    { name: "Joint Connector", image: "/products/joint.jpg" },
  ],
};

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-[#07090d] px-8 pt-36 pb-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
            Product Catalogue
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            Explore Our Product Systems
          </h1>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className={`rounded-3xl border p-5 text-left transition ${
                  activeCategory === category.name
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-white/10 bg-white/5 hover:border-orange-400/50"
                }`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="mb-6 h-40 w-full rounded-2xl object-cover"
                />

                <h3 className="text-2xl font-semibold">{category.name}</h3>
              </motion.button>
            ))}
          </div>

          {activeCategory && (
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {productsData[activeCategory].map((product, index) => (
                <div
                  key={product.name}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-56 w-full rounded-2xl object-cover"
                  />
                  <h3 className="mt-6 text-2xl font-semibold">
                    {product.name}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
