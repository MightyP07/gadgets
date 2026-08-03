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
        duration: 0.35,
      }}
      className="group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#D4A13A] via-[#C58D1C] to-[#8F6211] lg:rounded-[42px] shadow-[0_40px_90px_rgba(152,112,24,.35)]"
    >
      {/* Background Lighting */}

      <div className="absolute inset-0">

        <div className="absolute -left-28 -top-28 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-yellow-100/10 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.15),transparent_45%)]" />

      </div>

      <div className="relative grid items-center gap-12 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">

        {/* Vehicle Image */}

        <div className="relative order-2 mx-auto h-[300px] w-full max-w-[360px] sm:h-[360px] sm:max-w-[440px] lg:order-1 lg:h-[430px] lg:max-w-none">

          {/* Road Reflection */}

          <div className="absolute bottom-6 left-8 right-8 h-6 rounded-full bg-black/30 blur-xl sm:h-8 lg:left-10 lg:right-10" />

          {/* Gold Glow */}

          <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-100/20 blur-[90px] sm:h-56 sm:w-56 lg:h-64 lg:w-64 lg:blur-[120px]" />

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
            className="absolute inset-0 z-20 m-auto w-[92%] drop-shadow-[0_35px_45px_rgba(0,0,0,.45)] sm:w-[94%] lg:w-[95%]"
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
            className="absolute left-3 top-10 h-5 w-5 rounded-full bg-white/30 sm:left-4 sm:top-12 sm:h-6 sm:w-6"
          />

          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-6 top-16 h-3 w-3 rounded-full bg-yellow-200/60 sm:right-10 sm:top-20 sm:h-4 sm:w-4"
          />

          <motion.div
            animate={{
              y: [0, -14, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="absolute bottom-16 left-6 h-4 w-4 rounded-full bg-white/20 sm:bottom-20 sm:left-8 sm:h-5 sm:w-5"
          />

        </div>

        {/* Content */}

        <div className="order-1 lg:order-2">

          <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-[3px] text-white backdrop-blur sm:px-5 sm:text-sm sm:tracking-[4px]">
            VEHICLE FINANCING
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:mt-8 lg:text-6xl">

            Drive Your
            <br />

            Dream Vehicle

          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-yellow-50 sm:text-lg sm:leading-8 lg:mt-8">

            Get access to reliable financing for personal and commercial
            vehicles with flexible repayment options tailored to your
            financial goals.

          </p>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">

            {[
              "SUV",
              "Sedan",
              "Commercial",
              "Pickup",
              "Luxury",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full bg-white/10 px-4 py-2 text-xs text-white backdrop-blur sm:px-5 sm:py-3 sm:text-sm"
              >
                {item}
              </span>

            ))}

          </div>

          {/* Statistics */}

          <div className="mt-8 grid grid-cols-3 gap-4 text-center lg:mt-10">

            <div>

              <h3 className="text-2xl font-black text-white sm:text-3xl">
                500+
              </h3>

              <p className="mt-2 text-xs text-yellow-100 sm:text-sm">
                Vehicles
              </p>

            </div>

            <div>

              <h3 className="text-2xl font-black text-white sm:text-3xl">
                24hrs
              </h3>

              <p className="mt-2 text-xs text-yellow-100 sm:text-sm">
                Approval
              </p>

            </div>

            <div>

              <h3 className="text-2xl font-black text-white sm:text-3xl">
                98%
              </h3>

              <p className="mt-2 text-xs text-yellow-100 sm:text-sm">
                Satisfaction
              </p>

            </div>

          </div>

          <button className="group/button mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-[#8F6211] transition duration-300 hover:gap-5 sm:mt-10 sm:w-fit">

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