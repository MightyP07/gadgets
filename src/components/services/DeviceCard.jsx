import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import iphone from "../../assets/services/iphone.png";
import macbook from "../../assets/services/macbook.png";
import airpods from "../../assets/services/airpods.png";
import watch from "../../assets/services/wristwatch.png";

export default function DeviceCard() {
  return (
    <motion.article
      whileHover={{
        y: -12,
      }}
      transition={{
        duration: 0.35,
      }}
      className="group relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#2563EB] p-6 sm:p-8 lg:rounded-[42px] lg:p-10 shadow-[0_40px_90px_rgba(11,39,94,.35)]"
    >
      {/* Decorative blobs */}

      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D4A13A]/25 blur-3xl" />

      {/* Grid */}

      <div className="relative grid items-center gap-12 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold tracking-[3px] sm:tracking-[4px] text-[#D4A13A] backdrop-blur">
            PREMIUM DEVICES
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:mt-8 lg:text-6xl">

            Own Premium
            <br />

            Gadgets Today

          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-blue-100 sm:text-lg sm:leading-8 lg:mt-8">

            Finance flagship smartphones,
            MacBooks, tablets and accessories
            with affordable monthly repayments.

          </p>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">

            {[
              "iPhone",
              "Samsung",
              "MacBook",
              "iPad",
              "AirPods",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full bg-white/10 px-4 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm text-white backdrop-blur"
              >
                {item}
              </span>

            ))}

          </div>

          <button className="group/button mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-[#081C4B] transition duration-300 hover:gap-5 sm:mt-10 sm:w-fit">

            Explore Devices

            <ArrowRight
              className="transition group-hover/button:translate-x-1"
              size={19}
            />

          </button>

        </div>

        {/* RIGHT */}

        <div className="relative mx-auto h-[320px] w-full max-w-[360px] sm:h-[380px] sm:max-w-[430px] lg:h-[430px] lg:max-w-none">

          {/* Glow */}

          <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-[100px] sm:h-56 sm:w-56 sm:blur-[120px]" />

          {/* MacBook */}

          <motion.img
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            src={macbook}
            alt="MacBook"
            className="absolute bottom-0 left-0 w-[260px] drop-shadow-[0_30px_35px_rgba(0,0,0,.45)] sm:w-[310px] lg:w-[360px]"
          />

          {/* iPhone */}

          <motion.img
            animate={{
              y: [0, -18, 0],
              rotate: [-2, 2, -2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            src={iphone}
            alt="iPhone"
            className="absolute right-2 top-2 z-20 w-[120px] sm:right-4 sm:w-[145px] lg:right-5 lg:w-[170px]"
          />

          {/* Watch */}

          <motion.img
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            src={watch}
            alt="Smart Watch"
            className="absolute left-2 top-6 z-30 w-[65px] sm:left-5 sm:w-[78px] lg:left-8 lg:top-8 lg:w-[90px]"
          />

          {/* AirPods */}

          <motion.img
            animate={{
              y: [0, -14, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
            }}
            src={airpods}
            alt="AirPods"
            className="absolute bottom-8 right-0 w-[80px] sm:w-[95px] lg:bottom-12 lg:w-[110px]"
          />

        </div>

      </div>

    </motion.article>
  );
}