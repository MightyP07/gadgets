import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Choose Your Product",
    text:
      "Browse available phones, laptops, vehicles, generators and other products.",
  },

  {
    number: "02",
    title: "Submit Application",
    text:
      "Complete the financing application and upload the required documents.",
  },

  {
    number: "03",
    title: "Application Review",
    text:
      "Our team reviews your application and verifies your information.",
  },

  {
    number: "04",
    title: "Approval",
    text:
      "Receive approval and sign your financing agreement.",
  },

  {
    number: "05",
    title: "Receive Your Item",
    text:
      "Collect your gadget and begin convenient monthly repayments.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0A2E73] py-28 text-white">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-semibold uppercase tracking-[5px] text-[#D4A13A]">
            HOW IT WORKS
          </span>

          <h2 className="mt-5 text-5xl font-black">
            Finance In Five Easy Steps
          </h2>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-5">

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * .1,
              }}
              viewport={{ once: true }}
              className="relative"
            >

              <div className="mb-6 text-6xl font-black text-[#D4A13A]/30">
                {step.number}
              </div>

              <h3 className="text-2xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 leading-7 text-blue-100">
                {step.text}
              </p>

              {index !== steps.length - 1 && (
                <div className="absolute right-[-20px] top-8 hidden h-[2px] w-10 bg-[#D4A13A] lg:block" />
              )}

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}