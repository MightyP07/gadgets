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
        duration: .35,
      }}
      className="group relative overflow-hidden rounded-[42px] bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#2563EB] p-10 shadow-[0_40px_90px_rgba(11,39,94,.35)]"
    >
      {/* Decorative blobs */}

      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D4A13A]/25 blur-3xl" />

      {/* Grid */}

      <div className="relative grid items-center gap-10 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold tracking-[4px] text-[#D4A13A] backdrop-blur">
            PREMIUM DEVICES
          </span>

          <h2 className="mt-8 text-5xl font-black leading-tight text-white">

            Own Premium
            <br />

            Gadgets Today

          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-blue-100">

            Finance flagship smartphones, MacBooks,
            tablets and accessories with affordable
            monthly repayments.

          </p>

          <div className="mt-10 flex flex-wrap gap-3">

            {[
              "iPhone",
              "Samsung",
              "MacBook",
              "iPad",
              "AirPods",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full bg-white/10 px-5 py-3 text-sm text-white backdrop-blur"
              >
                {item}
              </span>

            ))}

          </div>

          <button className="group/button mt-10 flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-[#081C4B] transition duration-300 hover:gap-5">

            Explore Devices

            <ArrowRight
              className="transition group-hover/button:translate-x-1"
              size={19}
            />

          </button>

        </div>

        {/* RIGHT */}

        <div className="relative h-[430px]">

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
            alt=""
            className="absolute bottom-0 left-0 w-[360px] drop-shadow-[0_30px_35px_rgba(0,0,0,.45)]"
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
            alt=""
            className="absolute right-5 top-2 z-20 w-[170px]"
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
            alt=""
            className="absolute left-8 top-8 z-30 w-[90px]"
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
            alt=""
            className="absolute bottom-12 right-0 w-[110px]"
          />

          {/* Glow */}

          <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-[120px]" />

        </div>

      </div>

    </motion.article>
  );
}