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
        duration: 0.35,
      }}
      className="group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF5FF] shadow-[0_30px_70px_rgba(15,23,42,.08)] lg:rounded-[48px]"
    >
      {/* Background */}

      <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-yellow-200/30 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-200/25 blur-3xl" />

      <div className="grid items-center gap-12 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-12">

        {/* Left */}

        <div>

          <span className="inline-block rounded-full bg-[#D4A13A]/10 px-4 py-2 text-xs font-bold tracking-[3px] text-[#C18C17] sm:px-5 sm:text-sm sm:tracking-[4px]">
            SOLAR SOLUTIONS
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 sm:text-5xl lg:mt-8 lg:text-6xl">

            Power Your
            <br />

            Home Every Day

          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mt-8">

            Finance complete solar systems,
            premium inverters and backup
            batteries without paying everything
            upfront.

          </p>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">

            {[
              "Solar Panels",
              "Inverters",
              "Lithium Batteries",
              "Installation",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-700 sm:px-5 sm:py-3 sm:text-sm"
              >
                {item}
              </span>

            ))}

          </div>

          <button className="group/button mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#081C4B] px-8 py-5 font-bold text-white transition duration-300 hover:gap-5 sm:mt-10 sm:w-fit">

            Explore Solar

            <ArrowRight
              className="transition group-hover/button:translate-x-1"
              size={20}
            />

          </button>

        </div>

        {/* Product Composition */}

        <div className="relative mx-auto h-[320px] w-full max-w-[360px] sm:h-[380px] sm:max-w-[430px] lg:h-[480px] lg:max-w-none">

          {/* Sun Glow */}

          <div className="absolute left-1/2 top-6 h-40 w-40 -translate-x-1/2 rounded-full bg-yellow-300/40 blur-[90px] sm:top-8 sm:h-48 sm:w-48 lg:top-10 lg:h-56 lg:w-56 lg:blur-[120px]" />

          {/* Solar Panel */}

          <motion.img
            src={panel}
            alt="Solar Panel"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="absolute bottom-6 left-0 w-[250px] drop-shadow-[0_30px_35px_rgba(0,0,0,.25)] sm:w-[300px] lg:bottom-8 lg:w-[360px]"
          />

          {/* Inverter */}

          <motion.img
            src={inverter}
            alt="Solar Inverter"
            animate={{
              y: [0, -14, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute right-0 top-8 w-[130px] sm:w-[155px] lg:top-12 lg:w-[190px]"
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
            className="absolute right-6 top-4 h-20 w-20 rounded-full border border-yellow-300/40 sm:h-24 sm:w-24 lg:right-8 lg:top-6 lg:h-28 lg:w-28"
          />

          <motion.div
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute right-1 top-0 h-28 w-28 rounded-full border border-yellow-300/20 sm:h-32 sm:w-32 lg:right-2 lg:h-40 lg:w-40"
          />

        </div>

      </div>

    </motion.section>
  );
}