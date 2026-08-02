import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import panel from "../../assets/services/solar-panel.png";
import inverter from "../../assets/services/inverter.png";

export default function SolarShowcase() {
  return (
    <motion.section
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: .35,
      }}
      className="group relative overflow-hidden rounded-[48px] bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF5FF] shadow-[0_30px_70px_rgba(15,23,42,.08)]"
    >
      {/* Background */}

      <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-yellow-200/30 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-200/25 blur-3xl" />

      <div className="grid items-center gap-10 p-12 lg:grid-cols-2">

        {/* Left */}

        <div>

          <span className="rounded-full bg-[#D4A13A]/10 px-5 py-2 text-sm font-bold tracking-[4px] text-[#C18C17]">
            SOLAR SOLUTIONS
          </span>

          <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">

            Power Your
            <br />
            Home Every Day

          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-slate-600">

            Finance complete solar systems,
            premium inverters and backup
            batteries without paying everything
            upfront.

          </p>

          <div className="mt-10 flex flex-wrap gap-3">

            {[
              "Solar Panels",
              "Inverters",
              "Lithium Batteries",
              "Installation",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full bg-slate-100 px-5 py-3 font-medium text-slate-700"
              >
                {item}
              </span>

            ))}

          </div>

          <button className="group/button mt-10 flex items-center gap-3 rounded-2xl bg-[#081C4B] px-8 py-5 font-bold text-white transition duration-300 hover:gap-5">

            Explore Solar

            <ArrowRight
              className="transition group-hover/button:translate-x-1"
              size={20}
            />

          </button>

        </div>

        {/* Product Composition */}

        <div className="relative h-[480px]">

          {/* Sun Glow */}

          <div className="absolute left-1/2 top-10 h-56 w-56 -translate-x-1/2 rounded-full bg-yellow-300/40 blur-[120px]" />

          {/* Panel */}

          <motion.img
            src={panel}
            alt=""
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="absolute bottom-8 left-0 w-[360px] drop-shadow-[0_30px_35px_rgba(0,0,0,.25)]"
          />

          {/* Inverter */}

          <motion.img
            src={inverter}
            alt=""
            animate={{
              y: [0, -14, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute right-0 top-12 w-[190px]"
          />

          {/* Energy Rings */}

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-8 top-6 h-28 w-28 rounded-full border border-yellow-300/40"
          />

          <motion.div
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute right-2 top-0 h-40 w-40 rounded-full border border-yellow-300/20"
          />

        </div>

      </div>

    </motion.section>
  );
}