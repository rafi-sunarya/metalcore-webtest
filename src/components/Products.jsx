import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Products() {
  const products = [
  {
    title: "Aluminium Profiles",
    desc: "Precision engineered aluminium systems for modern structures.",
    image: "/products/aluminium-profile.png",
  },
  {
    title: "Doors & Windows",
    desc: "Premium framing systems for residential and commercial spaces.",
    image: "/products/door-frame.jpg",
  },
  {
    title: "Facade Systems",
    desc: "Contemporary architectural facade solutions with durability.",
    image: "/products/facade.jpg",
  },
  {
    title: "Partitions",
    desc: "Flexible interior partition systems with clean modern aesthetics.",
    image: "/products/connector.jpg",
  },
];

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[#0b0f16] px-8 py-24 text-white"
    >

    <motion.img
  src="/products/gear.png"
  alt="gear decoration"
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 0.20, scale: 1 }}
  viewport={{ once: false, amount: 0.5 }}
  transition={{ duration: 1, ease: "easeOut" }}
  className="pointer-events-none absolute -left-20 bottom-10 w-[320px] animate-float-slow"
/>

<motion.img
  src="/products/gear.png"
  alt="gear decoration"
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 0.20, scale: 1 }}
  viewport={{ once: false, amount: 0.5 }}
  transition={{ duration: 1, ease: "easeOut" }}
  className="pointer-events-none absolute -right-32 top-20 w-90 animate-float-slow-reverse"
/>

      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
          Product Categories
        </p>

        <h2 className="mt-4 text-5xl font-bold">
          Engineered Product Solutions
        </h2>

        <div className="mt-8">
  <Link
    to="/products"
    className="rounded-full bg-orange-500 px-6 py-3 font-semibold transition hover:bg-orange-600"
  >
    View Full Catalogue
  </Link>
</div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-3 hover:border-orange-400/50"
            >
              <img
  src={product.image}
  alt={product.title}
  className="mb-6 h-32 w-full rounded-2xl object-cover"
/>

              <h3 className="text-2xl font-semibold">{product.title}</h3>

              <p className="mt-4 text-gray-400">{product.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}