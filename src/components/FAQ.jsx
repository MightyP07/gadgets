import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Who can apply for financing?",
    answer:
      "Anyone who meets our eligibility requirements and provides the required documentation can apply.",
  },
  {
    question: "How long does approval take?",
    answer:
      "Most applications are reviewed within 24–72 hours depending on documentation.",
  },
  {
    question: "Can I finance an iPhone or MacBook?",
    answer:
      "Yes. We finance smartphones, laptops, home appliances, vehicles, generators, solar systems and more.",
  },
  {
    question: "Do you offer business financing?",
    answer:
      "Yes. We provide financing options for entrepreneurs and growing businesses.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
<section
  id="faq"
  className="relative overflow-hidden bg-[#F8FAFD] py-32"
>
  {/* Ambient Background */}

  <div className="absolute inset-0">

    <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-100/30 blur-[180px]" />

    <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-[#D4A13A]/10 blur-[180px]" />

  </div>

  <div className="relative mx-auto max-w-7xl px-6">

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
        duration: .7,
      }}

      viewport={{
        once: true,
      }}

      className="mx-auto max-w-4xl text-center"

    >

      <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">

        HAVE QUESTIONS?

      </span>

      <h2 className="mt-6 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">

        Everything You
        <br />

        Need To Know

      </h2>

      <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">

        We believe financing should be simple and transparent.
        Here are answers to the questions we receive most often
        from our customers before they apply.

      </p>

    </motion.div>

    {/* Quick Stats */}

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

      className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3"

    >

      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">

        <h3 className="text-4xl font-black text-[#0A2E73]">

          24hrs

        </h3>

        <p className="mt-3 text-slate-600">

          Average Approval

        </p>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">

        <h3 className="text-4xl font-black text-[#D4A13A]">

          500+

        </h3>

        <p className="mt-3 text-slate-600">

          Happy Customers

        </p>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">

        <h3 className="text-4xl font-black text-[#0A2E73]">

          98%

        </h3>

        <p className="mt-3 text-slate-600">

          Satisfaction Rate

        </p>

      </div>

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

    {/* FAQ Cards */}

    <div className="mx-auto mt-20 max-w-5xl space-y-6">

        {/* <div className="mt-16 space-y-6"> */}

{faqs.map((faq, index) => (
  <motion.div
    key={faq.question}
    initial={{
      opacity: 0,
      y: 30,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      duration: 0.5,
      delay: index * 0.08,
    }}
    viewport={{
      once: true,
    }}
    className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:border-[#D4A13A] hover:shadow-[0_20px_60px_rgba(10,46,115,.12)]"
  >
    <button
      onClick={() =>
        setActive(active === index ? -1 : index)
      }
      className="flex w-full items-center justify-between gap-6 p-8 text-left"
    >
      {/* Left */}

      <div className="flex items-center gap-5">

        {/* Question Icon */}

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${
            active === index
              ? "bg-[#0A2E73] text-white"
              : "bg-[#0A2E73]/10 text-[#0A2E73] group-hover:bg-[#D4A13A] group-hover:text-black"
          }`}
        >

          <span className="text-2xl font-black">?</span>

        </div>

        {/* Question */}

        <h3 className="text-lg font-bold text-slate-900 lg:text-xl">

          {faq.question}

        </h3>

      </div>

      {/* Expand Button */}

      <motion.div
        animate={{
          rotate: active === index ? 180 : 0,
        }}
        transition={{
          duration: 0.3,
        }}
        className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
          active === index
            ? "bg-[#D4A13A]"
            : "bg-slate-100"
        }`}
      >

        <ChevronDown className="h-5 w-5" />

      </motion.div>

    </button>

    <AnimatePresence>

      {active === index && (

        <motion.div
          initial={{
            height: 0,
            opacity: 0,
          }}
          animate={{
            height: "auto",
            opacity: 1,
          }}
          exit={{
            height: 0,
            opacity: 0,
          }}
          transition={{
            duration: 0.35,
          }}
          className="overflow-hidden"
        >

          {/* Gold Divider */}

          <div className="mx-8 h-px bg-gradient-to-r from-transparent via-[#D4A13A] to-transparent" />

          {/* Answer */}

          <div className="px-8 pb-8 pt-6">

            <p className="leading-8 text-slate-600">

              {faq.answer}

            </p>

          </div>

        </motion.div>

      )}

    </AnimatePresence>

  </motion.div>
))}

      {/* Still Have Questions? */}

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
        className="relative mt-24 overflow-hidden rounded-[40px] bg-gradient-to-r from-[#081C4B] via-[#0A2E73] to-[#1246B3] p-10 shadow-[0_30px_100px_rgba(8,28,75,.30)] lg:p-16"
      >
        {/* Ambient Glow */}

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#D4A13A]/20 blur-[150px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-300/20 blur-[150px]" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.3fr_.7fr]">

          {/* Left */}

          <div>

            <span className="rounded-full bg-white/10 px-5 py-2 text-xs font-bold tracking-[4px] text-[#D4A13A] backdrop-blur">

              STILL NEED HELP?

            </span>

            <h3 className="mt-8 text-4xl font-black leading-tight text-white lg:text-5xl">

              Our Team Is Ready
              <br />

              To Help You.

            </h3>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-blue-100">

              Whether you have questions about eligibility,
              repayments, documentation or available products,
              our friendly support team is always available to
              guide you through every step of the financing
              process.

            </p>

          </div>

          {/* Contact Cards */}

          <div className="grid gap-5">

            <motion.a
              href="https://wa.me/234XXXXXXXXXX"
              whileHover={{
                y: -5,
                scale: 1.02,
              }}
              className="rounded-3xl bg-white p-6 shadow-xl transition"
            >

              <p className="text-sm uppercase tracking-[3px] text-[#D4A13A]">

                WhatsApp

              </p>

              <h4 className="mt-2 text-2xl font-black text-[#081C4B]">

                Chat With Us

              </h4>

              <p className="mt-2 text-slate-600">

                Fast responses from our support team.

              </p>

            </motion.a>

            <motion.a
              href="tel:+234XXXXXXXXXX"
              whileHover={{
                y: -5,
                scale: 1.02,
              }}
              className="rounded-3xl bg-white p-6 shadow-xl transition"
            >

              <p className="text-sm uppercase tracking-[3px] text-[#D4A13A]">

                Phone

              </p>

              <h4 className="mt-2 text-2xl font-black text-[#081C4B]">

                Call Us

              </h4>

              <p className="mt-2 text-slate-600">

                Speak directly with a financing advisor.

              </p>

            </motion.a>

          </div>

        </div>

      </motion.div>

            {/* Premium Closing Statement */}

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
          duration: 0.8,
          delay: 0.2,
        }}
        viewport={{
          once: true,
        }}
        className="relative mt-24 text-center"
      >
        <span className="font-semibold uppercase tracking-[6px] text-[#D4A13A]">

          WE'RE HERE FOR YOU

        </span>

        <h3 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">

          Simple.
          <span className="text-[#0A2E73]"> Transparent.</span>
          <br />

          Built Around You.

        </h3>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">

          Every application is handled with professionalism,
          transparency and care. From your first enquiry to the
          day you receive your product, our goal is to make
          financing straightforward, affordable and completely
          stress-free.

        </p>

      </motion.div>

      {/* Animated Divider */}

      <div className="relative mx-auto mt-20 max-w-5xl">

        <div className="h-px bg-slate-200" />

        <motion.div
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 h-px w-48 bg-gradient-to-r from-transparent via-[#D4A13A] to-transparent"
        />

      </div>

    </div>

        </div>
  </section>

        
  );
}