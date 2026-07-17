import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const submit = (event) => {
    event.preventDefault();

    alert("Thank you for contacting NMBK! We will get back to you shortly.");
  };

  return (
    <section id="contact" className="px-5 py-24">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-violet-950 shadow-2xl lg:grid-cols-[.85fr_1.15fr]">

        {/* LEFT SIDE */}

        <div className="relative overflow-hidden p-8 text-white sm:p-12">

          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl"></div>

          <div className="relative">

            <SectionTitle
              center={false}
              eyebrow="CONTACT"
              title="Let's Build Something Amazing Together"
              description="Whether you need a website, video editing, AI solution, Bharatanatyam classes, music, bhajans or creative services—we'd love to hear from you."
            />

            <div className="mt-10 space-y-6">

              {/* EMAIL */}

              <a
                href="mailto:servernmbk@gmail.com"
                className="flex items-center gap-4 text-violet-100 hover:text-white transition"
              >
                <Mail className="text-amber-300" />
                <span>servernmbk@gmail.com</span>
              </a>

              {/* PHONE */}

              <a
                href="tel:+918904982950"
                className="flex items-center gap-4 text-violet-100 hover:text-white transition"
              >
                <Phone className="text-amber-300" />
                <span>+91 89049 82950</span>
              </a>

              {/* LOCATION */}

              <div className="flex items-center gap-4 text-violet-100">
                <MapPin className="text-amber-300" />
                <span>Bengaluru, Karnataka, India</span>
              </div>

              {/* WHATSAPP */}

              <a
                href="https://wa.me/918904982950"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-violet-100 hover:text-green-300 transition"
              >
                <MessageCircle className="text-green-400" />
                <span>WhatsApp : +91 89049 82950</span>
              </a>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <form
          onSubmit={submit}
          className="bg-white p-8 sm:p-12"
        >

          <div className="grid gap-5 sm:grid-cols-2">

            <label className="text-sm font-bold text-violet-950">

              Your Name

              <input
                required
                placeholder="Enter your name"
                className="mt-2 w-full rounded-2xl border border-violet-100 bg-violet-50/50 px-4 py-3 outline-none focus:border-violet-400"
              />

            </label>

            <label className="text-sm font-bold text-violet-950">

              Email / Phone

              <input
                required
                placeholder="Enter email or phone"
                className="mt-2 w-full rounded-2xl border border-violet-100 bg-violet-50/50 px-4 py-3 outline-none focus:border-violet-400"
              />

            </label>

          </div>

          <label className="mt-5 block text-sm font-bold text-violet-950">

            Service Required

            <select
              className="mt-2 w-full rounded-2xl border border-violet-100 bg-violet-50/50 px-4 py-3 outline-none focus:border-violet-400"
            >
              <option>Website Development</option>
              <option>AI Solutions</option>
              <option>Video Editing</option>
              <option>Bharatanatyam Classes</option>
              <option>Music Classes</option>
              <option>Bhajans</option>
              <option>Art & Craft</option>
              <option>Cultural Activities</option>
              <option>Other</option>
            </select>

          </label>

          <label className="mt-5 block text-sm font-bold text-violet-950">

            Tell us about your idea

            <textarea
              rows="6"
              required
              placeholder="Describe your requirement..."
              className="mt-2 w-full resize-none rounded-2xl border border-violet-100 bg-violet-50/50 px-4 py-3 outline-none focus:border-violet-400"
            ></textarea>

          </label>

          <button
            className="mt-8 w-full rounded-full bg-gradient-to-r from-violet-700 via-fuchsia-600 to-orange-500 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
          >
            Send Enquiry
          </button>

        </form>

      </div>
    </section>
  );
}