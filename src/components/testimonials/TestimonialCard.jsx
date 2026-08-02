import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function TestimonialCard({
  name,
  role,
  review,
  rating = 5,
  avatar,
  featured = false,
  delay = 0,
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
      className={`group relative overflow-hidden rounded-[36px] border transition-all duration-500
      ${
        featured
          ? "border-[#D4A13A] bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#1246B3] p-10 text-white shadow-[0_35px_100px_rgba(10,46,115,.35)]"
          : "border-slate-200 bg-white p-8 shadow-lg hover:border-[#D4A13A] hover:shadow-[0_25px_70px_rgba(10,46,115,.15)]"
      }`}
    >
      {/* Ambient Glow */}

      <div
        className={`absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[120px]
        ${
          featured
            ? "bg-[#D4A13A]/20"
            : "bg-[#D4A13A]/10"
        }`}
      />

      <div className="relative">

        {/* Quote */}

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl
          ${
            featured
              ? "bg-white/10"
              : "bg-[#0A2E73]/10"
          }`}
        >
          <Quote
            size={30}
            className={
              featured
                ? "text-white"
                : "text-[#0A2E73]"
            }
          />
        </div>

        {/* Stars */}

        <div className="mt-8 flex gap-1">

          {Array.from({ length: rating }).map((_, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                scale: 0,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: delay + index * 0.08,
              }}
              viewport={{
                once: true,
              }}
            >
              <Star
                size={18}
                fill="#D4A13A"
                color="#D4A13A"
              />
            </motion.div>

          ))}

        </div>

        {/* Review */}

        <p
          className={`mt-8 leading-9 italic
          ${
            featured
              ? "text-blue-100"
              : "text-slate-600"
          }`}
        >
          "{review}"
        </p>

        {/* Customer */}

        <div className="mt-10 flex items-center gap-4">

          {avatar ? (

            <img
              src={avatar}
              alt={name}
              className="h-16 w-16 rounded-full object-cover ring-4 ring-white/20"
            />

          ) : (

            <div
              className={`flex h-16 w-16 items-center justify-center rounded-full text-lg font-black
              ${
                featured
                  ? "bg-white text-[#0A2E73]"
                  : "bg-[#0A2E73] text-white"
              }`}
            >
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </div>

          )}

          <div>

            <h4
              className={`text-xl font-bold
              ${
                featured
                  ? "text-white"
                  : "text-slate-900"
              }`}
            >
              {name}
            </h4>

            <p
              className={
                featured
                  ? "text-blue-200"
                  : "text-slate-500"
              }
            >
              {role}
            </p>

          </div>

        </div>

      </div>

      {/* Premium Border */}

      <div className="pointer-events-none absolute inset-0 rounded-[36px] ring-1 ring-white/5" />

    </motion.article>
  );
}