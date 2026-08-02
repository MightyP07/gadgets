import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import suv from "../../assets/services/suv.png";

export default function VehicleCard() {
  return (
    <motion.article
      whileHover={{
        y: -12,
      }}
      transition={{
        duration: .35,
      }}
      className="group relative overflow-hidden rounded-[42px] bg-gradient-to-br from-[#D4A13A] via-[#C58D1C] to-[#8F6211] shadow-[0_40px_90px_rgba(152,112,24,.35)]"
    >
      {/* Background Lighting */}

      <div className="absolute inset-0">

        <div className="absolute -left-28 -top-28 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-yellow-100/10 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.15),transparent_45%)]" />

      </div>

      <div className="relative grid items-center gap-10 p-10 lg:grid-cols-2">

        {/* Vehicle Image */}

        <div className="relative order-2 h-[430px] lg:order-1">

          {/* Road Reflection */}

          <div className="absolute bottom-6 left-10 right-10 h-8 rounded-full bg-black/30 blur-xl" />

          {/* Gold Glow */}

          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-100/20 blur-[120px]" />

          {/* Floating Vehicle */}

          <motion.img
            src={suv}
            alt="SUV"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 z-20 m-auto w-[95%] drop-shadow-[0_35px_45px_rgba(0,0,0,.45)]"
          />

          {/* Decorative Orbs */}

          <motion.div
            animate={{
              y: [0, -18, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute left-4 top-12 h-6 w-6 rounded-full bg-white/30"
          />

          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-10 top-20 h-4 w-4 rounded-full bg-yellow-200/60"
          />

          <motion.div
            animate={{
              y: [0, -14, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="absolute bottom-20 left-8 h-5 w-5 rounded-full bg-white/20"
          />

        </div>

        {/* Content */}

        <div className="order-1 lg:order-2">

          <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-semibold tracking-[4px] text-white backdrop-blur">
            VEHICLE FINANCING
          </span>

          <h2 className="mt-8 text-5xl font-black leading-tight text-white">

            Drive Your
            <br />
            Dream Vehicle

          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-yellow-50">

            Get access to reliable financing for personal and commercial
            vehicles with flexible repayment options tailored to your
            financial goals.

          </p>

          <div className="mt-10 flex flex-wrap gap-3">

            {[
              "SUV",
              "Sedan",
              "Commercial",
              "Pickup",
              "Luxury",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full bg-white/10 px-5 py-3 text-sm text-white backdrop-blur"
              >
                {item}
              </span>

            ))}

          </div>

          {/* Statistics */}

          <div className="mt-10 grid grid-cols-3 gap-4">

            <div>

              <h3 className="text-3xl font-black text-white">
                500+
              </h3>

              <p className="mt-2 text-sm text-yellow-100">
                Vehicles
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-black text-white">
                24hrs
              </h3>

              <p className="mt-2 text-sm text-yellow-100">
                Approval
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-black text-white">
                98%
              </h3>

              <p className="mt-2 text-sm text-yellow-100">
                Satisfaction
              </p>

            </div>

          </div>

          <button className="group/button mt-10 flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-[#8F6211] transition duration-300 hover:gap-5">

            Explore Vehicles

            <ArrowRight
              size={20}
              className="transition group-hover/button:translate-x-1"
            />

          </button>

        </div>

      </div>

    </motion.article>
  );
}