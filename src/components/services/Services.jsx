import { motion } from "framer-motion";

import DeviceCard from "./DeviceCard";
import VehicleCard from "./VehicleCard";
import SolarShowcase from "./SolarShowcase";
import ProductGallery from "./ProductGallery";
import StatsBanner from "./StatsBanner";

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F5F8FC]"
    >
      {/* Background Mesh */}

      <div className="absolute inset-0">

        {/* Top Glow */}

        <div className="absolute left-0 top-0 h-[700px] w-[700px] rounded-full bg-blue-200/20 blur-[160px]" />

        {/* Bottom Glow */}

        <div className="absolute right-0 bottom-0 h-[700px] w-[700px] rounded-full bg-[#D4A13A]/10 blur-[180px]" />

      </div>

      <div className="relative">

        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto max-w-7xl px-6 pt-32 text-center"
        >
          <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">
            OUR SOLUTIONS
          </span>

          <h2 className="mt-6 text-6xl font-black leading-tight text-slate-900">
            Premium Financing.
            <br />
            Built Around You.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            We help individuals and businesses access the products they
            need today through flexible financing, while also providing
            digital solutions that help businesses grow.
          </p>
        </motion.div>

        {/* Device */}

        <div className="mx-auto mt-24 max-w-7xl px-6">
          <DeviceCard />
        </div>

        {/* Vehicle */}

        <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-6">
          <VehicleCard />
        </div>

        {/* Solar */}

        <div className="mx-auto -mt-10 max-w-7xl px-6">
          <SolarShowcase />
        </div>
                {/* Soft Divider */}

        <div className="relative mx-auto mt-24 mb-24 max-w-7xl px-6">

          <div className="relative h-px overflow-hidden rounded-full bg-slate-200">

            <motion.div

              animate={{
                x: ["-100%", "100%"],
              }}

              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}

              className="absolute inset-y-0 w-40 bg-gradient-to-r from-transparent via-[#D4A13A] to-transparent"

            />

          </div>

        </div>

        {/* Product Gallery */}

        <div className="relative">

          <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#D4A13A]/10 blur-[150px]" />

          <div className="mx-auto max-w-7xl px-6">

            <ProductGallery />

          </div>

        </div>

        {/* Transition */}

        <div className="relative mx-auto mt-28 max-w-6xl">

          <motion.div

            initial={{
              opacity: 0,
              scaleX: .8,
            }}

            whileInView={{
              opacity: 1,
              scaleX: 1,
            }}

            viewport={{
              once: true,
            }}

            className="h-px bg-gradient-to-r from-transparent via-[#0A2E73]/40 to-transparent"

          />

        </div>

        {/* Statistics */}

        <div className="relative mt-28">

          {/* Background Glow */}

          <div className="absolute inset-0">

            <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-300/20 blur-[120px]" />

            <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#D4A13A]/15 blur-[120px]" />

          </div>

          <StatsBanner />

        </div>

        {/* Premium CTA */}

        <motion.div

          initial={{
            opacity: 0,
            y: 70,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          className="relative mx-auto -mt-24 mb-32 max-w-6xl px-6"

        >

          <div className="overflow-hidden rounded-[42px] bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#1246B3] shadow-[0_50px_120px_rgba(8,28,75,.35)]">

            {/* Decorative Lights */}

            <div className="absolute left-12 top-12 h-52 w-52 rounded-full bg-[#D4A13A]/20 blur-[120px]" />

            <div className="absolute right-12 bottom-12 h-64 w-64 rounded-full bg-blue-300/15 blur-[140px]" />

            <div className="relative grid items-center gap-10 p-12 lg:grid-cols-[1.4fr_.6fr] lg:p-16">

              {/* Left */}

              <div>

                <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold tracking-[4px] text-[#D4A13A] backdrop-blur">
                  READY TO GET STARTED?
                </span>

                <h2 className="mt-8 text-5xl font-black leading-tight text-white">

                  Everything You Need.
                  <br />
                  One Trusted Partner.

                </h2>

                <p className="mt-8 max-w-2xl text-lg leading-8 text-blue-100">

                  Finance premium gadgets, vehicles,
                  solar systems and home appliances,
                  while accessing business solutions
                  designed to help you grow with confidence.

                </p>

              </div>

              {/* Right */}

              <div className="rounded-[30px] bg-white/10 p-8 backdrop-blur-xl">

                <h3 className="text-3xl font-black text-white">

                  Let's Talk

                </h3>

                <p className="mt-5 leading-8 text-blue-100">

                  Our advisors are ready to guide you
                  toward the best financing solution.

                </p>

                <button className="group mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#D4A13A] py-5 text-lg font-bold text-black transition duration-300 hover:scale-[1.03]">

                  Contact Our Team

                </button>

              </div>

            </div>

          </div>

        </motion.div>
                {/* Ambient Noise Overlay */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

      </div>

    </section>
  );
}