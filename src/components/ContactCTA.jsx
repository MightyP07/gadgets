import { motion } from "framer-motion";
import {
  ArrowRight,
  Users,
  Trophy,
  Wallet,
  CheckCircle2,
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Handshake,
} from "lucide-react";
import { useState } from "react";

export default function ContactCTA() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    address: "",
    experience: "",
    meeting: "",
    guarantorName: "",
    guarantorPhone: "",
    referral: "",
    commission: "",
    start: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    const response = await fetch(
      "https://formspree.io/f/mrennajq",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    if (response.ok) {

      setSuccess(true);

     setForm({
  name: "",
  email: "",
  phone: "",
  whatsapp: "",
  address: "",
  experience: "",
  meeting: "",
  guarantorName: "",
  guarantorPhone: "",
  referral: "",
  commission: "",
  start: "",
});

    } else {

      alert("Something went wrong. Please try again.");

    }

  } catch (error) {

    alert("Network error. Please try again.");

  } finally {

    setLoading(false);

  }
};

  return (
    <section
      id="apply"
      className="relative overflow-hidden bg-gradient-to-br from-[#071B49] via-[#0A2E73] to-[#1246B3] py-28"
    >
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4A13A]/20 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 text-center text-white"
        >
          <span className="tracking-[5px] uppercase text-[#D4A13A] font-semibold">
            WE ARE HIRING
          </span>

          <h2 className="mt-5 text-5xl font-black lg:text-6xl">
            Become A Sales Representative
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-blue-100">
            Join one of Nigeria's growing gadget financing companies and
            earn commissions while helping people own phones, laptops,
            solar systems, vehicles and home appliances.
          </p>
        </motion.div>

        <div className="grid overflow-hidden rounded-[40px] bg-white shadow-[0_40px_80px_rgba(0,0,0,.25)] lg:grid-cols-[1fr_1.3fr]">

          {/* LEFT PANEL */}

          <div className="relative overflow-hidden bg-[#081C4B] p-12 text-white">

            <div className="absolute right-[-80px] top-[-80px] h-56 w-56 rounded-full bg-[#D4A13A]/20 blur-2xl" />

            <h3 className="text-4xl font-black">
              Why Join Us?
            </h3>

            <p className="mt-6 leading-8 text-blue-100">
              Build a rewarding career while helping customers finance
              the gadgets and equipment they need.
            </p>

            <div className="mt-12 space-y-5">

              {[
                "High Commission Structure",
                "Weekly Training Sessions",
                "Performance Bonuses",
                "Flexible Working Hours",
                "Career Growth Opportunities",
                "Supportive Sales Team",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4"
                >
                  <CheckCircle2
                    size={22}
                    className="text-[#D4A13A]"
                  />

                  <span>{item}</span>
                </div>
              ))}

            </div>

            <div className="mt-14 grid grid-cols-2 gap-5">

              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

                <Users
                  className="text-[#D4A13A]"
                  size={34}
                />

                <h4 className="mt-4 text-3xl font-black">
                  500+
                </h4>

                <p className="mt-2 text-blue-200">
                  Sales Partners
                </p>

              </div>

              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

                <Wallet
                  className="text-[#D4A13A]"
                  size={34}
                />

                <h4 className="mt-4 text-3xl font-black">
                  ₦50M+
                </h4>

                <p className="mt-2 text-blue-200">
                  Commission Paid
                </p>

              </div>

              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

                <Trophy
                  className="text-[#D4A13A]"
                  size={34}
                />

                <h4 className="mt-4 text-3xl font-black">
                  4.9★
                </h4>

                <p className="mt-2 text-blue-200">
                  Team Rating
                </p>

              </div>

              <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

                <Briefcase
                  className="text-[#D4A13A]"
                  size={34}
                />

                <h4 className="mt-4 text-3xl font-black">
                  10+
                </h4>

                <p className="mt-2 text-blue-200">
                  Product Categories
                </p>

              </div>

            </div>

            <div className="mt-14 rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur">

              <p className="italic leading-8 text-blue-100">
                "Success in sales isn't about convincing people.
                It's about helping them solve real problems."
              </p>

            </div>

          </div>

          {/* FORM */}

          <div className="bg-white p-12">

            <h3 className="text-4xl font-black text-slate-900">
              Staff Onboarding Form
            </h3>

            <p className="mt-4 text-slate-600">
              Complete the application below and our recruitment
              team will contact you.
            </p>

            {
  success && (
    <div className="mb-8 rounded-2xl border border-green-300 bg-green-50 p-5 text-green-700">
      ✅ Application submitted successfully. Our recruitment team will contact you shortly.
    </div>
  )
}

            <form
              onSubmit={handleSubmit}
              className="mt-10"
            >

              <div className="grid gap-6 md:grid-cols-2">

                <div className="relative">

                  <User
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    name="name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                  />

                </div>

                <div className="relative">

                  <Mail
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                  />

                </div>

                <div className="relative">

                  <Phone
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    name="phone"
                    placeholder="Phone Number"
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                  />

                </div>
                                <div className="relative">

                  <Phone
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    name="whatsapp"
                    placeholder="WhatsApp Number"
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                  />

                </div>

              </div>

              {/* Address */}

              <div className="relative mt-6">

                <MapPin
                  className="absolute left-4 top-4 text-slate-400"
                  size={20}
                />

                <textarea
                  name="address"
                  rows="3"
                  placeholder="Residential Address"
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                />

              </div>

              {/* Experience */}

              <div className="mt-6 grid gap-6 md:grid-cols-2">

                <div>

                  <label className="mb-3 block font-semibold text-slate-700">
                    Do you have any sales experience?
                  </label>

                  <select
                    name="experience"
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-300 p-4 outline-none transition focus:border-[#0A2E73]"
                  >
                    <option value="">Select</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>

                </div>

                <div>

                  <label className="mb-3 block font-semibold text-slate-700">
                    Preferred way of meeting customers
                  </label>

                  <select
                    name="meeting"
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-300 p-4 outline-none transition focus:border-[#0A2E73]"
                  >
                    <option value="">Choose One</option>
                    <option>Physical Meeting</option>
                    <option>Phone Calls</option>
                    <option>WhatsApp</option>
                    <option>Social Media</option>
                    <option>Referral</option>
                    <option>Combination</option>
                  </select>

                </div>

              </div>

              {/* Guarantor */}

              <div className="mt-6 grid gap-6 md:grid-cols-2">

                <div className="relative">

                  <User
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    name="guarantorName"
                    placeholder="Guarantor Name"
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                  />

                </div>

                <div className="relative">

                  <Phone
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    name="guarantorPhone"
                    placeholder="Guarantor Phone Number"
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                  />

                </div>

              </div>

              {/* Referral */}

              <div className="relative mt-6">

                <Handshake
                  className="absolute left-4 top-4 text-slate-400"
                  size={20}
                />

                <input
                  name="referral"
                  placeholder="Who referred you to us?"
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#0A2E73]"
                />

              </div>

              {/* Bottom Questions */}

              <div className="mt-8 grid gap-8 md:grid-cols-2">

                <div>

                  <label className="mb-4 block font-semibold text-slate-700">
                    Would you like to earn commission on other products?
                  </label>

                  <div className="flex gap-6">

                    <label className="flex items-center gap-2">

                      <input
                        type="radio"
                        name="commission"
                        value="Yes"
                        onChange={handleChange}
                      />

                      Yes

                    </label>

                    <label className="flex items-center gap-2">

                      <input
                        type="radio"
                        name="commission"
                        value="No"
                        onChange={handleChange}
                      />

                      No

                    </label>

                  </div>

                </div>

                <div>

                  <label className="mb-4 block font-semibold text-slate-700">
                    Would you like to start immediately?
                  </label>

                  <div className="flex gap-6">

                    <label className="flex items-center gap-2">

                      <input
                        type="radio"
                        name="start"
                        value="Yes"
                        onChange={handleChange}
                      />

                      Yes

                    </label>

                    <label className="flex items-center gap-2">

                      <input
                        type="radio"
                        name="start"
                        value="No"
                        onChange={handleChange}
                      />

                      No

                    </label>

                  </div>

                </div>

              </div>
                            {/* Agreement */}

              <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">

                <label className="flex items-start gap-4">

                  <input
                    type="checkbox"
                    required
                    className="mt-1 h-5 w-5 accent-[#0A2E73]"
                  />

                  <span className="leading-7 text-slate-600">
                    I certify that the information provided above is
                    accurate and complete. I understand that providing
                    false information may affect my application.
                  </span>

                </label>

              </div>

              {/* Submit */}

              <button
  type="submit"
  disabled={loading}
  className="group mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#D4A13A] to-[#F0C86A] py-5 text-lg font-bold text-black shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-70"
>

                {loading ? "Submitting..." : "Submit Application"}

                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />

              </button>

              {/* Bottom Note */}

              <div className="mt-8 rounded-2xl bg-blue-50 p-5">

                <p className="text-center text-sm leading-7 text-slate-600">
                  🔒 Your information is kept confidential and will only
                  be used for recruitment purposes.
                </p>

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}