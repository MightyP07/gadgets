import { motion } from "framer-motion";

import PartnerCard from "./PartnerCard";

// Logos
import apple from "../../assets/partners/apple.png";
import samsung from "../../assets/partners/samsung.png";
import hp from "../../assets/partners/hp.png";
import dell from "../../assets/partners/dell.png";
import lenovo from "../../assets/partners/lenovo.png";
import lg from "../../assets/partners/lg.png";
import hisense from "../../assets/partners/hisense.png";
import infinix from "../../assets/partners/infinix.png";

const partners = [
  {
    name: "Apple",
    logo: apple,
    height: "h-12",
  },
  {
    name: "Samsung",
    logo: samsung,
    height: "h-10",
  },
  {
    name: "Dell",
    logo: dell,
    height: "h-12",
  },
  {
    name: "HP",
    logo: hp,
    height: "h-14",
  },
  {
    name: "Lenovo",
    logo: lenovo,
    height: "h-9",
  },
  {
    name: "LG",
    logo: lg,
    height: "h-12",
  },
  {
    name: "Hisense",
    logo: hisense,
    height: "h-8",
  },
  {
    name: "Infinix",
    logo: infinix,
    height: "h-10",
  },
];

export default function Partners() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-white py-32"
    >
      {/* Ambient Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[170px]" />

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D4A13A]/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Header */}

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

            TRUSTED BRANDS

          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">

            Premium Products
            <br />

            From Industry Leaders

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">

            We proudly work with globally recognised brands to
            provide authentic gadgets, electronics, appliances,
            vehicles and technology solutions that you can trust.

          </p>

        </motion.div>

        {/* Premium Divider */}

        <motion.div
          initial={{
            opacity: 0,
            scaleX: .7,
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

        {/* Logo Grid Starts Here */}
                <div className="relative mt-24">

          {/* Floating Glow */}

          <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A13A]/10 blur-[170px]" />

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {partners.map((partner, index) => (

              <motion.div
                key={partner.name}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                }}
                viewport={{
                  once: true,
                }}
                className={`
                  ${
                    index === 1 || index === 6
                      ? "lg:translate-y-10"
                      : ""
                  }

                  ${
                    index === 3
                      ? "lg:-translate-y-10"
                      : ""
                  }
                `}
              >

                <PartnerCard
                  logo={partner.logo}
                  name={partner.name}
                  logoHeight={partner.height}
                  delay={index * 0.08}
                />

              </motion.div>

            ))}

          </div>

        </div>

        {/* Trust Strip */}

        <motion.div

          initial={{
            opacity:0,
            y:40,
          }}

          whileInView={{
            opacity:1,
            y:0,
          }}

          transition={{
            duration:.8,
            delay:.3,
          }}

          viewport={{
            once:true,
          }}

          className="mt-24 flex flex-wrap items-center justify-center gap-5"

        >

          {[
            "100% Genuine Products",
            "Authorised Brand Partners",
            "Manufacturer Warranty",
            "Quality Assured",
          ].map((item) => (

            <div
              key={item}
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-md transition duration-300 hover:border-[#D4A13A] hover:-translate-y-1"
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
          className="relative mt-24 overflow-hidden rounded-[40px] border border-slate-200 bg-gradient-to-r from-white via-slate-50 to-white p-10 shadow-xl lg:p-16"
        >
          {/* Ambient Lights */}

          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#0A2E73]/5 blur-[140px]" />

          <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D4A13A]/15 blur-[140px]" />

          <div className="relative flex flex-col items-center justify-between gap-10 lg:flex-row">

            {/* Left */}

            <div>

              <span className="rounded-full bg-[#D4A13A]/10 px-5 py-2 text-xs font-bold tracking-[4px] text-[#D4A13A]">

                QUALITY YOU CAN TRUST

              </span>

              <h3 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">

                Every Product.
                <br />

                Carefully Selected.

              </h3>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">

                We partner with reputable manufacturers and
                trusted suppliers to ensure every product we
                finance meets high standards of quality,
                authenticity and long-term reliability.

              </p>

            </div>

            {/* Right */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-3xl bg-[#081C4B] p-8 text-white shadow-xl">

                <p className="text-sm uppercase tracking-[3px] text-blue-200">

                  Authentic

                </p>

                <h4 className="mt-3 text-4xl font-black">

                  100%

                </h4>

                <p className="mt-2 text-blue-100">

                  Genuine Products

                </p>

              </div>

              <div className="rounded-3xl bg-[#D4A13A] p-8 text-black shadow-xl">

                <p className="text-sm uppercase tracking-[3px]">

                  Support

                </p>

                <h4 className="mt-3 text-4xl font-black">

                  Always

                </h4>

                <p className="mt-2">

                  Before & After Purchase

                </p>

              </div>

            </div>

          </div>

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
            className="absolute top-0 h-px w-44 bg-gradient-to-r from-transparent via-[#D4A13A] to-transparent"
          />

        </div>

      </div>

    </section>
  );
}