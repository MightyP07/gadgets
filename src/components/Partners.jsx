import { motion } from "framer-motion";

const partners = [
  "PalmPay",
  "Aida Credit",
  "RenMoney",
  "Fast Credit",
  "Watu",
  "FairMoney",
  "Carbon",
  "Moniepoint",
];

export default function Partners() {
  return (
    <section
      id="partners"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-2xl text-center">

          <span className="font-semibold uppercase tracking-[5px] text-[#D4A13A]">
            OUR PARTNERS
          </span>

          <h2 className="mt-5 text-5xl font-black text-slate-900">
            Trusted By Leading Brands
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            We work alongside trusted financial institutions and
            technology companies to deliver reliable financing
            solutions.
          </p>

        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {partners.map((partner, index) => (

            <motion.div

              key={partner}

              initial={{
                opacity: 0,
                y: 30,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              viewport={{
                once: true,
              }}

              transition={{
                delay: index * .08,
              }}

              whileHover={{
                scale: 1.05,
              }}

              className="flex h-36 items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-md transition hover:shadow-xl"
            >

              <h3 className="text-2xl font-bold text-[#0A2E73]">
                {partner}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}