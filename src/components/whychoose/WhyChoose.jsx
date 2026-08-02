import { motion } from "framer-motion";
import {
  ShieldCheck,
  Wallet,
  Clock3,
  Headset,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Clock3,
    title: "Fast Approval",
    description:
      "Our streamlined process ensures qualified applications are reviewed quickly, helping you access financing without unnecessary delays.",
  },

  {
    icon: ShieldCheck,
    title: "Safe & Transparent",
    description:
      "Every financing plan is clearly explained with straightforward repayment terms and no hidden surprises.",
  },

  {
    icon: Headset,
    title: "Dedicated Support",
    description:
      "Our experienced team is available to guide you before, during and after your financing journey.",
  },

  {
    icon: Wallet,
    title: "Flexible Payments",
    description:
      "Choose repayment plans that fit your budget while still getting access to the products you need today.",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-white py-32"
    >
      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[160px]" />

        <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-[#D4A13A]/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-start gap-20 lg:grid-cols-[.9fr_1.1fr]">

          {/* LEFT COLUMN */}

          <motion.div

            initial={{
              opacity: 0,
              x: -60,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            viewport={{
              once: true,
            }}

          >

            <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">

              WHY CHOOSE US

            </span>

            <h2 className="mt-6 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">

              More Than
              <br />

              Financing.

            </h2>

            <p className="mt-8 max-w-xl text-lg leading-9 text-slate-600">

              We combine flexible financing,
              transparent processes and dedicated
              customer support to help individuals
              and businesses access quality products
              with confidence.

            </p>

            {/* Accent */}

            <div className="mt-14 flex items-start gap-5">

              <div className="mt-2 h-28 w-1 rounded-full bg-gradient-to-b from-[#D4A13A] to-[#0A2E73]" />

              <p className="max-w-md leading-8 text-slate-600">

                Every application is handled with professionalism,
                speed and integrity because trust is just as important
                as the products we finance.

              </p>

            </div>
                        {/* Trust Badge */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
                duration: 0.6,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                y: -4,
              }}
              className="mt-12 inline-flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0A2E73] text-white">

                <ShieldCheck size={28} />

              </div>

              <div>

                <p className="text-lg font-bold text-slate-900">
                  Trusted Financing Partner
                </p>

                <p className="text-sm text-slate-500">
                  Helping customers own premium products with confidence.
                </p>

              </div>

            </motion.div>

            {/* Trust Chips */}

            <div className="mt-12 flex flex-wrap gap-4">

              {[
                "24hr Approval",
                "Flexible Plans",
                "Secure Process",
                "Dedicated Support",
              ].map((item) => (

                <motion.div
                  key={item}
                  whileHover={{
                    y: -4,
                    scale: 1.03,
                  }}
                  className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-md"
                >
                  {item}
                </motion.div>

              ))}

            </div>

            {/* CTA */}

            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: .98,
              }}
              className="mt-14 rounded-2xl bg-[#0A2E73] px-8 py-5 text-lg font-bold text-white shadow-xl transition hover:bg-[#123f97]"
            >
              Start Your Application
            </motion.button>

          </motion.div>

          {/* RIGHT COLUMN */}

          <div className="relative">

            {/* Floating Background */}

            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#D4A13A]/10 blur-[120px]" />

            <div className="grid gap-8 md:grid-cols-2">
                            {features.map((feature, index) => (

              <motion.div
                key={feature.title}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: .6,
                  delay: index * .15,
                }}
                viewport={{
                  once: true,
                }}
                className={index % 2 !== 0 ? "md:translate-y-10" : ""}
              >

                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={index * .1}
                />

              </motion.div>

            ))}

          </div>

        </div>
            </div>
             {/* Bottom Statement */}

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
            duration: .8,
            delay: .2,
          }}

          viewport={{
            once: true,
          }}

          className="relative mt-28 overflow-hidden rounded-[40px] border border-slate-200 bg-gradient-to-r from-white via-slate-50 to-white p-10 shadow-xl lg:p-14"

        >

          {/* Background Glow */}

          <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#0A2E73]/5 blur-[120px]" />

          <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#D4A13A]/10 blur-[120px]" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">

            <div>

              <span className="rounded-full bg-[#D4A13A]/10 px-4 py-2 text-xs font-bold tracking-[3px] text-[#D4A13A]">

                YOUR SUCCESS IS OUR PRIORITY

              </span>

              <h3 className="mt-6 text-4xl font-black leading-tight text-slate-900">

                Financing Made Simple.
                <br />

                Built Around Your Goals.

              </h3>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">

                Whether you're financing a smartphone,
                vehicle, solar system or growing your
                business, we're committed to making the
                process simple, transparent and stress-free.

              </p>

            </div>

            <motion.button

              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: .98,
              }}

              className="rounded-2xl bg-[#D4A13A] px-10 py-5 text-lg font-bold text-black shadow-xl transition hover:shadow-2xl"

            >

              Apply Today

            </motion.button>

          </div>

        </motion.div>

      </div>

    </section>

  );
}
