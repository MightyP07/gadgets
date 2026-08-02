import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -10,
      }}
      className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-[#D4A13A] hover:shadow-2xl"
    >
      {/* Glow */}

      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D4A13A]/10 blur-3xl transition duration-500 group-hover:scale-150" />

      <div className="relative">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0A2E73] text-white shadow-lg">

          <Icon size={30} />

        </div>

        <h3 className="mt-8 text-2xl font-black text-slate-900">

          {title}

        </h3>

        <p className="mt-5 leading-8 text-slate-600">

          {description}

        </p>

        <button className="mt-7 flex items-center gap-2 font-semibold text-[#0A2E73] transition group-hover:gap-4">

          Learn More

          <ArrowRight size={17} />

        </button>

      </div>

    </motion.article>
  );
}