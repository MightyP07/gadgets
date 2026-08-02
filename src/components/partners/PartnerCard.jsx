import { motion } from "framer-motion";

export default function PartnerCard({
  logo,
  name,
  delay = 0,
  logoHeight = "h-12",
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
        scale: 1.03,
      }}
      className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:border-[#D4A13A] hover:shadow-[0_25px_70px_rgba(10,46,115,.15)]"
    >
      {/* Ambient Glow */}

      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D4A13A]/10 blur-3xl transition duration-500 group-hover:scale-150" />

      {/* Soft Blue Glow */}

      <div className="absolute -left-12 bottom-0 h-32 w-32 rounded-full bg-blue-100/40 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col items-center justify-center">

        {/* Logo */}

        <motion.img
          src={logo}
          alt={name}
          className={`${logoHeight} w-auto object-contain transition-all duration-500 group-hover:scale-110`}
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            duration: 4 + delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.1,
          }}
        />

        {/* Brand Name */}

        <h3 className="mt-8 text-lg font-bold tracking-wide text-slate-700 transition duration-300 group-hover:text-[#0A2E73]">
          {name}
        </h3>

        {/* Decorative Line */}

        <div className="mt-5 h-1 w-12 rounded-full bg-slate-200 transition-all duration-500 group-hover:w-24 group-hover:bg-[#D4A13A]" />

      </div>

      {/* Premium Border */}

      <div className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-white/40" />

    </motion.article>
  );
}