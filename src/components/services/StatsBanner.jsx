import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    title: "Successful Financing",
    description:
      "Helping customers own gadgets, vehicles and solar solutions.",
  },
  {
    number: "24hrs",
    title: "Approval Time",
    description:
      "Fast processing for eligible financing applications.",
  },
  {
    number: "100%",
    title: "Transparent Process",
    description:
      "Clear repayment plans with no hidden surprises.",
  },
  {
    number: "5★",
    title: "Customer Experience",
    description:
      "Dedicated support before, during and after financing.",
  },
];

export default function StatsBanner() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#081C4B] via-[#0A2E73] to-[#1246B3]" />

      {/* Ambient Glow */}

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-300/20 blur-[140px]" />

      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#D4A13A]/20 blur-[150px]" />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >

          {stats.map((stat, index) => (

            <motion.div
              key={stat.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition-all duration-300 hover:border-[#D4A13A]/40 hover:bg-white/10"
            >

              <h2 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">
                {stat.number}
              </h2>

              <h3 className="mt-5 text-xl font-bold text-white lg:text-2xl">
                {stat.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                {stat.description}
              </p>

            </motion.div>

          ))}

        </motion.div>

      </div>

    </section>
  );
}