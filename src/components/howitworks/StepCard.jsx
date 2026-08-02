import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function StepCard({
  step,
  title,
  description,
  delay = 0,
  active = false,
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        delay,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -10,
      }}
      className={`group relative overflow-hidden rounded-[32px] border p-8 transition-all duration-500
      ${
        active
          ? "border-[#D4A13A] bg-gradient-to-br from-[#0A2E73] to-[#1246B3] text-white shadow-[0_25px_70px_rgba(10,46,115,.35)]"
          : "border-slate-200 bg-white shadow-lg hover:border-[#D4A13A]"
      }`}
    >
      {/* Ambient Glow */}

      <div
        className={`absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl transition duration-500 group-hover:scale-150 ${
          active
            ? "bg-[#D4A13A]/30"
            : "bg-[#D4A13A]/10"
        }`}
      />

      <div className="relative">

        {/* Step Number */}

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-black transition-all duration-300 ${
            active
              ? "bg-white text-[#0A2E73]"
              : "bg-[#0A2E73] text-white"
          }`}
        >
          {String(step).padStart(2, "0")}
        </div>

        {/* Heading */}

        <h3
          className={`mt-8 text-2xl font-black ${
            active ? "text-white" : "text-slate-900"
          }`}
        >
          {title}
        </h3>

        {/* Description */}

        <p
          className={`mt-5 leading-8 ${
            active ? "text-blue-100" : "text-slate-600"
          }`}
        >
          {description}
        </p>

        {/* Footer */}

        <div className="mt-8 flex items-center justify-between">

          <span
            className={`text-sm font-semibold tracking-[3px] uppercase ${
              active
                ? "text-[#D4A13A]"
                : "text-[#0A2E73]"
            }`}
          >
            Step {step}
          </span>

          <motion.div
            whileHover={{
              x: 4,
            }}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
              active
                ? "bg-white/15"
                : "bg-slate-100"
            }`}
          >
            <ArrowRight
              size={18}
              className={
                active
                  ? "text-white"
                  : "text-[#0A2E73]"
              }
            />
          </motion.div>

        </div>

      </div>

      {/* Premium Border */}

      <div className="absolute inset-0 rounded-[32px] ring-1 ring-white/5 pointer-events-none" />

    </motion.article>
  );
}