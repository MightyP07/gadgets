import {
  ShieldCheck,
  Clock3,
  Wallet,
  Headphones,
  BadgeCheck,
  Handshake,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <ShieldCheck size={30} />,
    title: "Trusted & Secure",
    description:
      "Every financing process is transparent, secure, and handled professionally.",
  },
  {
    icon: <Clock3 size={30} />,
    title: "Fast Approval",
    description:
      "Applications are processed quickly so you can get your gadgets without unnecessary delays.",
  },
  {
    icon: <Wallet size={30} />,
    title: "Flexible Payments",
    description:
      "Choose installment plans that suit your budget and financial goals.",
  },
  {
    icon: <BadgeCheck size={30} />,
    title: "Verified Partners",
    description:
      "We collaborate with trusted financial institutions and reputable brands.",
  },
  {
    icon: <Handshake size={30} />,
    title: "Simple Process",
    description:
      "No complicated paperwork. Apply online and receive updates every step of the way.",
  },
  {
    icon: <Headphones size={30} />,
    title: "Customer Support",
    description:
      "Our team is available to answer questions before, during and after your application.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-semibold uppercase tracking-[5px] text-[#D4A13A]">
            WHY CHOOSE US
          </span>

          <h2 className="mt-5 text-5xl font-black text-slate-900">
            Financing Built Around You
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We combine technology, trusted partnerships and flexible financing
            to make owning essential gadgets and equipment easier than ever.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * .08,
              }}
              className="rounded-3xl bg-white p-8 shadow-lg"
            >

              <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-[#0A2E73]">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {feature.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}