import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductCard({
  image,
  title,
  category,
  monthly,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: .25 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg"
    >
      <div className="relative h-72 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">

        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain p-10 transition duration-500 group-hover:scale-110"
        />

        <div className="absolute left-5 top-5 rounded-full bg-[#0A2E73] px-4 py-2 text-xs font-semibold text-white">
          {category}
        </div>

      </div>

      <div className="p-8">

        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-3 text-slate-600">
          Flexible repayment plan starting from
        </p>

        <div className="mt-4 text-3xl font-black text-[#0A2E73]">
          {monthly}
        </div>

        <button className="mt-8 flex items-center gap-2 rounded-xl bg-[#D4A13A] px-6 py-3 font-semibold transition hover:gap-4">
          Finance Now

          <ArrowRight size={18} />
        </button>

      </div>
    </motion.div>
  );
}