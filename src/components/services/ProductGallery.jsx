import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import tv from "../../assets/services/tv.png";
import laptop from "../../assets/services/macbook.png";
import generator from "../../assets/services/generator.png";

const products = [
  {
    image: tv,
    title: "Smart TVs",
    desc: "Premium entertainment systems",
    bg: "from-slate-900 to-slate-700",
  },
  {
    image: laptop,
    title: "Laptops",
    desc: "For work, school & business",
    bg: "from-[#0A2E73] to-[#2563EB]",
  },
  {
    image: generator,
    title: "Generators",
    desc: "Reliable backup power",
    bg: "from-[#D4A13A] to-[#9F7015]",
  },
];

export default function ProductGallery() {
  return (
    <section className="py-32">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="font-semibold tracking-[5px] uppercase text-[#D4A13A]">

            MORE PRODUCTS

          </span>

          <h2 className="mt-5 text-5xl font-black text-slate-900">

            Everything You Need.
            <br />
            One Trusted Partner.

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">

            Beyond gadgets and vehicles,
            we finance products that improve
            everyday life for homes and businesses.

          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {products.map((product, index) => (

            <motion.div

              key={product.title}

              initial={{
                opacity:0,
                y:60,
              }}

              whileInView={{
                opacity:1,
                y:0,
              }}

              transition={{
                delay:index*.15
              }}

              viewport={{
                once:true
              }}

              whileHover={{
                y:-15
              }}

              className={`group relative overflow-hidden rounded-[38px] bg-gradient-to-br ${product.bg} p-8 shadow-2xl`}
            >

              {/* Light */}

              <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-3xl"/>

              <div className="relative">

                <motion.img

                  animate={{
                    y:[0,-10,0]
                  }}

                  transition={{
                    duration:5,
                    repeat:Infinity
                  }}

                  src={product.image}

                  alt=""

                  className="mx-auto h-[260px] object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,.45)]"

                />

                <h3 className="mt-10 text-3xl font-black text-white">

                  {product.title}

                </h3>

                <p className="mt-4 leading-7 text-white/80">

                  {product.desc}

                </p>

                <button className="group/button mt-8 flex items-center gap-3 font-semibold text-white">

                  Learn More

                  <ArrowRight
                    size={18}
                    className="transition group-hover/button:translate-x-1"
                  />

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}