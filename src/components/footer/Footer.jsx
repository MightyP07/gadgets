import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#061631] text-white">

      {/* ================= CTA ================= */}

      <section className="relative overflow-hidden border-b border-white/10">

        {/* Background */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#081C4B] via-[#0A2E73] to-[#1246B3]" />

        {/* Gold Glow */}

        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#D4A13A]/20 blur-[170px]" />

        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-400/10 blur-[170px]" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-6 py-24 text-center lg:flex-row lg:text-left">

          {/* Left */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: .8,
            }}
          >

            <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">

              START TODAY

            </span>

            <h2 className="mt-6 text-5xl font-black leading-tight">

              Ready To Own
              <br />

              Your Next Device?

            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-blue-100">

              Apply today and enjoy flexible financing for
              smartphones, laptops, vehicles, solar systems,
              home appliances and more.

            </p>

          </motion.div>

          {/* CTA */}

<motion.button
  whileHover={{
    scale: 1.04,
    y: -2,
  }}
  whileTap={{
    scale: 0.98,
  }}
  className="group relative overflow-hidden rounded-2xl bg-[#D4A13A] px-10 py-5 text-lg font-bold text-black shadow-[0_20px_60px_rgba(212,161,58,.35)]"
>

  {/* Shimmer */}

  <span className="absolute inset-y-0 -left-40 w-24 rotate-12 bg-white/40 blur-xl transition-all duration-1000 group-hover:left-[120%]" />

  <span className="relative flex items-center gap-4">

    Apply For Financing

    <ArrowRight
      size={22}
      className="transition duration-300 group-hover:translate-x-1"
    />

  </span>

</motion.button>

        </div>

      </section>

      {/* Footer Starts Here */}
            <section className="relative">

        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

          {/* ================= Company ================= */}

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              duration: .7,
            }}

          >

            {/* Temporary Logo */}

            <div className="flex items-center gap-5">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#6EC6FF] via-[#3FA9F5] to-[#0A2E73] shadow-[0_20px_50px_rgba(0,0,0,.35)]">

                <span className="text-3xl font-black tracking-tight text-white">

                  AB

                </span>

              </div>

              <div>

                <h3 className="text-2xl font-black">

                  Abisob Tech

                </h3>

                <p className="text-blue-200">

                  Marketing Company

                </p>

              </div>

            </div>

            <p className="mt-8 max-w-md leading-8 text-slate-300">

              Making quality products more accessible through
              flexible financing solutions. From smartphones
              and laptops to vehicles, solar systems and home
              appliances, we're committed to helping individuals
              and businesses own what matters most.

            </p>

            {/* Coverage */}

            <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">

              <span className="font-semibold text-[#D4A13A]">

                ✔ Multiple Outlets Across Lagos

              </span>

            </div>

          </motion.div>

          {/* ================= Explore ================= */}

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: .1,
            }}

            viewport={{
              once: true,
            }}

          >

            <h4 className="text-xl font-black">

              Explore

            </h4>

            <div className="mt-8 space-y-4">

              {[
                "Home",
                "Services",
                "Why Choose Us",
                "How It Works",
                "Testimonials",
                "FAQ",
              ].map((item) => (

                <a

                  key={item}

                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}

                  className="block text-slate-300 transition hover:translate-x-2 hover:text-[#D4A13A]"

                >

                  {item}

                </a>

              ))}

            </div>

          </motion.div>

          {/* ================= Financing ================= */}

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: .2,
            }}

            viewport={{
              once: true,
            }}

          >

            <h4 className="text-xl font-black">

              Financing Solutions

            </h4>

            <div className="mt-8 space-y-4">

              {[
                "Phones",
                "Laptops",
                "Vehicles",
                "Solar Systems",
                "Generators",
                "Home Appliances",
              ].map((item) => (

                <p
                  key={item}
                  className="text-slate-300"
                >

                  {item}

                </p>

              ))}

            </div>

          </motion.div>

          {/* ================= Contact ================= */}

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: .3,
            }}

            viewport={{
              once: true,
            }}

          >

            <h4 className="text-xl font-black">

              Contact

            </h4>

            <div className="mt-8 space-y-6 text-slate-300">

              <div>

                <p className="font-semibold text-white">

                  Phone

                </p>

                <p className="mt-2">

                  07078951940

                </p>

              </div>

              <div>

                <p className="font-semibold text-white">

                  Email

                </p>

                <p className="mt-2 break-all">

                  hjbcs68@gmail.com

                </p>

              </div>

              <div>

                <p className="font-semibold text-white">

                  Head Office

                </p>

                <p className="mt-2 leading-7">

                  54, Adeniyi Jones Avenue,
                  Ikeja, Lagos.

                </p>

              </div>

              <div>

                <p className="font-semibold text-white">

                  Branch Office

                </p>

                <p className="mt-2 leading-7">

                  49 Arigbanla Street,
                  Iyana Odo,
                  Abule Egba,
                  Lagos.

                </p>

              </div>

            </div>

          </motion.div>

        </div>
              {/* ================= Bottom Footer ================= */}

      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-8 lg:flex-row">

          {/* Copyright */}

          <motion.div

            initial={{
              opacity: 0,
              y: 20,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              duration: .6,
            }}

            className="text-center lg:text-left"

          >

            <p className="text-slate-400">

              © {new Date().getFullYear()}{" "}

              <span className="font-semibold text-white">

                Abisob Tech & Marketing Company

              </span>

              . All Rights Reserved.

            </p>

            <p className="mt-2 text-sm text-slate-500">

              Website designed & developed by{" "}

              <span className="font-semibold text-[#D4A13A]">

                Promise Digital

              </span>

            </p>

          </motion.div>

          {/* Footer Links */}

          <motion.div

            initial={{
              opacity: 0,
              y: 20,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: .1,
            }}

            viewport={{
              once: true,
            }}

            className="flex flex-wrap items-center justify-center gap-8"

          >

            {[
              "Privacy Policy",
              "Terms & Conditions",
              "Apply Now",
            ].map((item) => (

              <a

                key={item}

                href="#"

                className="group relative w-fit text-slate-400 transition duration-300 hover:text-[#D4A13A]"

              >

<>
  {item}

  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#D4A13A] transition-all duration-300 group-hover:w-full" />
</>

              </a>

            ))}

          </motion.div>

          {/* Back To Top */}

          <motion.button

            initial={{
              opacity: 0,
              scale: .8,
            }}

            whileInView={{
              opacity: 1,
              scale: 1,
            }}

            whileHover={{
              y: -5,
              scale: 1.08,
            }}

            whileTap={{
              scale: .95,
            }}

            transition={{
              duration: .4,
            }}

            viewport={{
              once: true,
            }}

            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }

            className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4A13A] to-[#F3C969] text-black shadow-[0_15px_40px_rgba(212,161,58,.35)] transition"

          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 15l7-7 7 7"
              />
            </svg>

          </motion.button>

        </div>

      </div>

            {/* ================= Ambient Floating Lights ================= */}

      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.2, 0.45, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-0 top-24 h-80 w-80 rounded-full bg-[#D4A13A]/10 blur-[180px]"
      />

      <motion.div
        animate={{
          y: [0, 25, 0],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-0 bottom-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[200px]"
      />
      </section>
    </footer>
  )}