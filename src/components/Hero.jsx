import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Smartphone, Laptop } from "lucide-react";

export default function Hero() {
  return (
    <section
    id="hero"
    className="relative overflow-hidden bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#1246B3] text-white"
>

      {/* Background Blobs */}
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#D4A13A]/20 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm backdrop-blur">
              Trusted Gadget Financing
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight lg:text-7xl">
              Buy Gadgets
              <span className="block text-[#D4A13A]">
                Without Paying
              </span>
              Everything Today.
            </h1>

            <p className="mt-8 max-w-xl text-lg text-blue-100 leading-8">
              Finance phones, laptops, generators, solar systems,
              vehicles and home appliances with flexible installment
              plans that work for your budget.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <button className="group flex items-center gap-2 rounded-xl bg-[#D4A13A] px-8 py-4 font-semibold text-black transition hover:scale-105">

                Apply Now

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </button>

              <button className="rounded-xl border border-white/30 px-8 py-4 backdrop-blur transition hover:bg-white hover:text-black">
                Explore Services
              </button>

            </div>

            {/* FEATURES */}

            <div className="mt-14 grid grid-cols-2 gap-6">

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-white/10 p-3">
                  <ShieldCheck />
                </div>

                <div>

                  <h3 className="font-bold">
                    Trusted
                  </h3>

                  <p className="text-sm text-blue-200">
                    Secure Financing
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-white/10 p-3">
                  <Smartphone />
                </div>

                <div>

                  <h3 className="font-bold">
                    Gadgets
                  </h3>

                  <p className="text-sm text-blue-200">
                    Latest Devices
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative flex justify-center"
          >

            {/* Main Card */}

            <div className="relative rounded-[40px] border border-white/10 bg-white/10 p-10 backdrop-blur-xl shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=700"
                alt="Business Woman"
                className="h-[520px] rounded-3xl object-cover"
              />

              {/* Floating Card */}

              <motion.div

                animate={{
                  y: [0, -10, 0]
                }}

                transition={{
                  duration: 4,
                  repeat: Infinity
                }}

                className="absolute -left-10 top-12 rounded-2xl bg-white p-5 text-black shadow-2xl"
              >

                <Laptop
                  className="text-blue-700"
                  size={30}
                />

                <h4 className="mt-2 font-bold">
                  Laptops
                </h4>

                <p className="text-sm text-gray-500">
                  Easy Installments
                </p>

              </motion.div>

              <motion.div

                animate={{
                  y: [0, 12, 0]
                }}

                transition={{
                  duration: 5,
                  repeat: Infinity
                }}

                className="absolute -right-8 bottom-16 rounded-2xl bg-[#D4A13A] p-5 shadow-2xl"
              >

                <Smartphone
                  size={34}
                />

                <h4 className="mt-2 font-bold">
                  Phones
                </h4>

                <p className="text-sm">
                  Finance Today
                </p>

              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}