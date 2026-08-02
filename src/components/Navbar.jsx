import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { title: "Home", href: "#hero" },
  { title: "Services", href: "#services" },
  { title: "Products", href: "#products" },
  { title: "Partners", href: "#partners" },
  { title: "Testimonials", href: "#testimonials" },
  { title: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setOpen(false);

    const section = document.querySelector(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <button
          onClick={() => scrollToSection("#hero")}
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A2E73] text-xl font-black text-white shadow-lg">
            A
          </div>

          <div>

            <h2
              className={`text-lg font-bold ${
                scrolled ? "text-[#0A2E73]" : "text-white"
              }`}
            >
              Abisob Tech
            </h2>

            <p
              className={`text-xs ${
                scrolled ? "text-gray-500" : "text-blue-100"
              }`}
            >
              Gadgets & Financing
            </p>

          </div>
        </button>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 lg:flex">

          {navLinks.map((link) => (
            <button
              key={link.title}
              onClick={() => scrollToSection(link.href)}
              className={`font-medium transition hover:text-[#D4A13A] ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {link.title}
            </button>
          ))}

          <button
            className={`flex items-center gap-1 transition ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
          >
            More

            <ChevronDown size={16} />
          </button>

          <button className="rounded-xl bg-[#D4A13A] px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:shadow-xl">
            Apply Now
          </button>

        </nav>

        {/* Mobile */}

        <button
          className={`lg:hidden ${
            scrolled ? "text-[#0A2E73]" : "text-white"
          }`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.25 }}
            className="bg-white shadow-xl lg:hidden"
          >
            <div className="flex flex-col p-6">

              {navLinks.map((link) => (
                <button
                  key={link.title}
                  onClick={() => scrollToSection(link.href)}
                  className="border-b py-4 text-left font-medium"
                >
                  {link.title}
                </button>
              ))}

              <button className="mt-6 rounded-xl bg-[#D4A13A] py-4 font-semibold">
                Apply Now
              </button>

            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </header>
  );
}