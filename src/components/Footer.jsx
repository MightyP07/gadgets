import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#071C48] text-white">

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-14 lg:grid-cols-4">

          <div>

            <h2 className="text-3xl font-black">
              Abisob Tech
            </h2>

            <p className="mt-6 leading-8 text-blue-200">
              Making gadget financing simple, accessible and affordable
              for individuals and businesses.
            </p>

          </div>

          <div>

            <h3 className="mb-6 text-xl font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-blue-200">

              <li>Home</li>
              <li>Services</li>
              <li>Products</li>
              <li>Partners</li>
              <li>Contact</li>

            </ul>

          </div>

          <div>

            <h3 className="mb-6 text-xl font-bold">
              Contact
            </h3>

            <div className="space-y-5 text-blue-200">

              <div className="flex gap-3">

                <Phone />

                <span>+234 xxx xxx xxxx</span>

              </div>

              <div className="flex gap-3">

                <Mail />

                <span>info@abisobtech.com</span>

              </div>

              <div className="flex gap-3">

                <MapPin />

                <span>Lagos, Nigeria</span>

              </div>

            </div>

          </div>

          <div>

            <h3 className="mb-6 text-xl font-bold">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <button className="rounded-xl bg-white/10 p-4 hover:bg-[#D4A13A] hover:text-black transition">
                <Facebook />
              </button>

              <button className="rounded-xl bg-white/10 p-4 hover:bg-[#D4A13A] hover:text-black transition">
                <Instagram />
              </button>

              <button className="rounded-xl bg-white/10 p-4 hover:bg-[#D4A13A] hover:text-black transition">
                <Twitter />
              </button>

              <button className="rounded-xl bg-white/10 p-4 hover:bg-[#D4A13A] hover:text-black transition">
                <Linkedin />
              </button>

            </div>

          </div>

        </div>

        <div className="mt-20 border-t border-white/10 pt-8 text-center text-blue-300">

          © {new Date().getFullYear()} Abisob Tech & Marketing.
          All rights reserved.

        </div>

      </div>

    </footer>
  );
}