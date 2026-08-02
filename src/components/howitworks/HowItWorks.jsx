import { motion } from "framer-motion";
import StepCard from "./StepCard";

const steps = [
  {
    step: 1,
    title: "Choose Your Product",
    description:
      "Browse our available phones, laptops, vehicles, generators, solar systems and other products.",
  },
  {
    step: 2,
    title: "Submit Application",
    description:
      "Complete the financing application and provide the required information for processing.",
  },
  {
    step: 3,
    title: "Application Review",
    description:
      "Our team carefully reviews your application and verifies your submitted details.",
  },
  {
    step: 4,
    title: "Approval",
    description:
      "Once approved, you'll receive your financing offer and complete the agreement.",
  },
  {
    step: 5,
    title: "Receive Your Item",
    description:
      "Collect your product and begin enjoying flexible monthly repayments.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F8FAFD] py-32"
    >
      {/* Ambient Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-blue-200/20 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#D4A13A]/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">

            YOUR JOURNEY STARTS HERE

          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">

            Finance Your Next Purchase
            <br />

            In Five Simple Steps

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">

            We've simplified the financing process to make it
            straightforward, transparent and convenient. From
            selecting your preferred product to receiving it,
            every step is designed with your experience in mind.

          </p>

        </motion.div>

        {/* Timeline */}

        <motion.div

          initial={{
            opacity: 0,
            scaleX: 0,
          }}

          whileInView={{
            opacity: 1,
            scaleX: 1,
          }}

          transition={{
            duration: 1,
          }}

          viewport={{
            once: true,
          }}

          className="relative mx-auto mt-24 hidden max-w-6xl lg:block"

        >

          {/* Main Line */}

          <div className="h-1 rounded-full bg-slate-200" />

          {/* Animated Gold Line */}

          <motion.div

            initial={{
              width: 0,
            }}

            whileInView={{
              width: "100%",
            }}

            transition={{
              duration: 1.5,
              ease: "easeOut",
            }}

            viewport={{
              once: true,
            }}

            className="absolute left-0 top-0 h-1 rounded-full bg-gradient-to-r from-[#D4A13A] via-[#E8BF62] to-[#D4A13A]"

          />

        </motion.div>
                {/* Steps */}

        <div className="relative mt-20">

          {/* Desktop */}

          <div className="hidden gap-8 lg:grid lg:grid-cols-5">

            {steps.map((step, index) => (

              <motion.div
                key={step.step}
                initial={{
                  opacity: 0,
                  y: index % 2 === 0 ? 60 : 90,
                }}
                whileInView={{
                  opacity: 1,
                  y: index % 2 === 0 ? -20 : 20,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                viewport={{
                  once: true,
                }}
                className="relative"
              >

                {/* Timeline Dot */}

                <div className="absolute -top-16 left-1/2 z-20 -translate-x-1/2">

                  <motion.div
                    whileHover={{
                      scale: 1.15,
                    }}
                    className={`flex h-14 w-14 items-center justify-center rounded-full border-4 border-white shadow-xl ${
                      index === 2
                        ? "bg-[#D4A13A]"
                        : "bg-[#0A2E73]"
                    }`}
                  >

                    <span className="text-lg font-black text-white">

                      {step.step}

                    </span>

                  </motion.div>

                </div>

                <StepCard
                  step={step.step}
                  title={step.title}
                  description={step.description}
                  delay={index * 0.15}
                  active={index === 2}
                />

              </motion.div>

            ))}

          </div>

          {/* Mobile */}

          <div className="space-y-10 lg:hidden">

            {steps.map((step, index) => (

              <motion.div
                key={step.step}
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.12,
                }}
                viewport={{
                  once: true,
                }}
                className="relative pl-10"
              >

                {/* Vertical Line */}

                {index !== steps.length - 1 && (

                  <div className="absolute left-6 top-16 h-full w-1 rounded-full bg-slate-200" />

                )}

                {/* Number */}

                <div
                  className={`absolute left-0 top-5 flex h-12 w-12 items-center justify-center rounded-full text-lg font-black text-white shadow-lg ${
                    index === 2
                      ? "bg-[#D4A13A]"
                      : "bg-[#0A2E73]"
                  }`}
                >

                  {step.step}

                </div>

                <StepCard
                  step={step.step}
                  title={step.title}
                  description={step.description}
                  delay={0}
                  active={index === 2}
                />

              </motion.div>

            ))}

          </div>

        </div>
                {/* Bottom CTA */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          viewport={{
            once: true,
          }}
          className="relative mt-28 overflow-hidden rounded-[42px] bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#1246B3] p-10 shadow-[0_40px_120px_rgba(8,28,75,.35)] lg:p-16"
        >
          {/* Ambient Glow */}

          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#D4A13A]/20 blur-[120px]" />

          <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-blue-300/20 blur-[150px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.3fr_.7fr]">

            {/* Left */}

            <div>

              <span className="rounded-full bg-white/10 px-5 py-2 text-xs font-bold tracking-[4px] text-[#D4A13A] backdrop-blur">

                QUICK • SIMPLE • SECURE

              </span>

              <h3 className="mt-8 text-4xl font-black leading-tight text-white lg:text-5xl">

                Your Next Device,
                <br />

                Vehicle or Solar
                <br />

                Solution Is Within Reach.

              </h3>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-blue-100">

                We've removed the complexity from financing.
                Apply today, receive professional guidance,
                get approved and start enjoying the products
                you need with convenient repayment plans.

              </p>

            </div>

            {/* Right */}

            <div className="space-y-6">

              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-xl">

                <p className="text-sm uppercase tracking-[3px] text-blue-200">

                  Average Processing

                </p>

                <h4 className="mt-3 text-5xl font-black text-white">

                  24 Hours

                </h4>

              </div>

              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-xl">

                <p className="text-sm uppercase tracking-[3px] text-blue-200">

                  Flexible Repayment

                </p>

                <h4 className="mt-3 text-3xl font-black text-white">

                  Monthly Plans

                </h4>

              </div>

              <motion.button
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="w-full rounded-2xl bg-[#D4A13A] py-5 text-lg font-bold text-black shadow-xl transition hover:shadow-2xl"
              >

                Start Your Application

              </motion.button>

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  );
}