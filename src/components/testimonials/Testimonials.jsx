import { motion } from "framer-motion";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    name: "Michael Johnson",
    role: "iPhone Financing",
    review:
      "The entire financing process was incredibly smooth. I received my device much faster than I expected and the repayment plan fits my budget perfectly.",
    featured: false,
  },

  {
    name: "Sarah Williams",
    role: "Vehicle Financing",
    review:
      "Professional staff, transparent process and excellent customer service. I never imagined financing could be this easy.",
    featured: true,
  },

  {
    name: "Daniel Thompson",
    role: "Solar Financing",
    review:
      "Everything was explained clearly from beginning to end. I highly recommend them to anyone looking for reliable financing.",
    featured: false,
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F8FAFD] py-32"
    >
      {/* Ambient Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-200/20 blur-[180px]" />

        <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-[#D4A13A]/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Header */}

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
            duration: .7,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">

            CLIENT TESTIMONIALS

          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">

            Real Stories.
            <br />

            Real Experiences.

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">

            Our customers are at the heart of everything we do.
            Here's what they have to say about their financing
            journey and the experience of working with our team.

          </p>

        </motion.div>

        {/* Decorative Divider */}

        <motion.div
          initial={{
            opacity: 0,
            scaleX: .8,
          }}
          whileInView={{
            opacity: 1,
            scaleX: 1,
          }}
          transition={{
            duration: .8,
          }}
          viewport={{
            once: true,
          }}
          className="relative mx-auto mt-20 max-w-5xl"
        >

          <div className="h-px bg-slate-200" />

          <div className="absolute left-1/2 top-0 h-px w-52 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4A13A] to-transparent" />

        </motion.div>

        {/* Testimonials Begin Here */}
                <div className="relative mt-24">

          {/* Background Glow */}

          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A13A]/10 blur-[180px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.3fr_1fr] lg:items-center">

            {/* Left Card */}

            <motion.div
              initial={{
                opacity: 0,
                x: -50,
                rotate: -4,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                rotate: -3,
              }}
              transition={{
                duration: .7,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                rotate: 0,
                y: -10,
              }}
            >

              <TestimonialCard
                {...testimonials[0]}
                delay={0}
              />

            </motion.div>

            {/* Featured Card */}

            <motion.div
              initial={{
                opacity: 0,
                y: 60,
                scale: .92,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: .8,
              }}
              viewport={{
                once: true,
              }}
              className="relative z-20"
            >

              {/* Floating Badge */}

              <div className="absolute -top-6 left-1/2 z-30 -translate-x-1/2">

                <div className="rounded-full bg-[#D4A13A] px-6 py-3 text-xs font-black uppercase tracking-[4px] text-black shadow-xl">

                  Featured Review

                </div>

              </div>

              <TestimonialCard
                {...testimonials[1]}
                featured
                delay={.2}
              />

            </motion.div>

            {/* Right Card */}

            <motion.div
              initial={{
                opacity: 0,
                x: 50,
                rotate: 4,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                rotate: 3,
              }}
              transition={{
                duration: .7,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                rotate: 0,
                y: -10,
              }}
            >

              <TestimonialCard
                {...testimonials[2]}
                delay={.4}
              />

            </motion.div>

          </div>

        </div>

        {/* Trust Indicators */}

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
          className="mt-20 flex flex-wrap justify-center gap-5"
        >

          {[
            "Trusted Nationwide",
            "Verified Customers",
            "Transparent Financing",
            "Fast Approval Process",
          ].map((item) => (

            <div
              key={item}
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A13A]"
            >

              {item}

            </div>

          ))}

        </motion.div>
                {/* Premium Closing Banner */}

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
          className="relative mt-24 overflow-hidden rounded-[42px] bg-gradient-to-br from-[#081C4B] via-[#0A2E73] to-[#1246B3] p-10 shadow-[0_35px_120px_rgba(8,28,75,.35)] lg:p-16"
        >
          {/* Ambient Lights */}

          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#D4A13A]/20 blur-[140px]" />

          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-300/20 blur-[150px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">

            {/* Left */}

            <div>

              <span className="rounded-full bg-white/10 px-5 py-2 text-xs font-bold tracking-[4px] text-[#D4A13A] backdrop-blur">

                CUSTOMER SATISFACTION

              </span>

              <h3 className="mt-8 text-4xl font-black leading-tight text-white lg:text-5xl">

                Join Hundreds Of
                <br />

                Happy Customers
                <br />

                Across Nigeria.

              </h3>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-blue-100">

                From smartphones and laptops to vehicles,
                solar systems and home appliances, we're
                helping individuals and businesses access
                quality products through flexible financing.

              </p>

            </div>

            {/* Right */}

            <div className="grid grid-cols-2 gap-5">

              <div className="rounded-3xl bg-white/10 p-7 text-center backdrop-blur-xl">

                <h4 className="text-5xl font-black text-white">

                  500+

                </h4>

                <p className="mt-3 text-blue-100">

                  Happy Customers

                </p>

              </div>

              <div className="rounded-3xl bg-white/10 p-7 text-center backdrop-blur-xl">

                <h4 className="text-5xl font-black text-white">

                  98%

                </h4>

                <p className="mt-3 text-blue-100">

                  Satisfaction

                </p>

              </div>

              <div className="rounded-3xl bg-white/10 p-7 text-center backdrop-blur-xl">

                <h4 className="text-5xl font-black text-white">

                  ★4.9

                </h4>

                <p className="mt-3 text-blue-100">

                  Average Rating

                </p>

              </div>

              <div className="rounded-3xl bg-[#D4A13A] p-7 text-center shadow-xl">

                <h4 className="text-5xl font-black text-black">

                  24hrs

                </h4>

                <p className="mt-3 font-medium text-black">

                  Fast Approval

                </p>

              </div>

            </div>

          </div>

          {/* CTA */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
            }}
            viewport={{
              once: true,
            }}
            className="relative mt-14 flex justify-center"
          >

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="rounded-2xl bg-[#D4A13A] px-10 py-5 text-lg font-bold text-black shadow-xl transition hover:shadow-2xl"
            >

              Apply For Financing Today

            </motion.button>

          </motion.div>

        </motion.div>

        {/* Elegant Divider */}

        <div className="relative mx-auto mt-24 max-w-5xl">

          <div className="h-px bg-slate-200" />

          <motion.div
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 h-px w-48 bg-gradient-to-r from-transparent via-[#D4A13A] to-transparent"
          />

        </div>

      </div>

    </section>
  );
}