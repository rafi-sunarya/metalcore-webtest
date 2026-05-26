import gearA from "../components/img-src/gear.png";
import gearB from "../components/img-src/gear 1.png";
import gearC from "../components/img-src/gear 2.png";
import gearD from "../components/img-src/gear 3.png";
import gearE from "../components/img-src/gear 4.png";
import { Link } from "react-router-dom";

const applications = [
  {
    title: "Industrial Machinery",
    desc: "Gear and steel components for production machines and mechanical systems.",
    tag: "Heavy Duty",
  },
  {
    title: "Construction System",
    desc: "Steel and aluminium parts for building frames, supports, and structures.",
    tag: "Architecture",
  },
  {
    title: "Automotive Parts",
    desc: "Precision metal components for automotive and transport applications.",
    tag: "Mobility",
  },
  {
    title: "Factory Equipment",
    desc: "Durable parts for conveyors, tools, and manufacturing equipment.",
    tag: "Manufacturing",
  },
  {
    title: "Interior & Furniture",
    desc: "Clean metal systems for modern furniture, partitions, and interior details.",
    tag: "Interior",
  },
];

const gearImages = [gearA, gearB, gearC, gearD, gearE];

export default function Applications() {
  return (
    <section id="applications" className="bg-[#0b0f16] px-8 pb-28 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
          Applications
        </p>

        <h2 className="mt-4 max-w-3xl text-5xl font-bold leading-tight">
          Built for Industrial, Architectural, and Mechanical Needs
        </h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 lg:col-span-2">
            <p className="mb-4 text-sm text-orange-400">01 / Main Usage</p>
            <h3 className="text-3xl font-bold">{applications[0].title}</h3>
            <p className="mt-4 max-w-xl text-gray-400">
              {applications[0].desc}
            </p>

            <div className="mt-10 h-32 overflow-hidden rounded-2xl bg-linear-to-br from-orange-500/30 to-white/5 relative">
              <div className="flex w-max animate-gear-scroll gap-8 px-6 items-center h-full">
                {[...gearImages, ...gearImages].map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`gear-${index}`}
                    className="h-20 w-20 object-contain opacity-90"
                  />
                ))}
              </div>
            </div>
          </div>

          {applications.slice(1).map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-orange-400/50"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                {index + 2}
              </div>

              <p className="text-xs uppercase tracking-[0.25em] text-orange-400">
                {item.tag}
              </p>

              <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>

              <p className="mt-4 text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/applications"
            className="rounded-full bg-orange-500 px-8 py-4 font-semibold transition hover:bg-orange-600"
          >
            Explore Industries
          </Link>

          <button className="rounded-full border border-white/15 px-8 py-4 font-semibold transition hover:bg-white/10">
            Request Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
