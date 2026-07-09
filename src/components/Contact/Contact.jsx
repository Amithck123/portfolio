import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Connect EmailJS here to send emails.\n\nMessage Submitted Successfully!"
    );

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center">
          Get In
          <span className="text-blue-500"> Touch</span>
        </h2>

        <p className="text-center text-gray-400 mt-5 mb-16">
          Let's discuss your next project or job opportunity.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT */}

          <div className="space-y-6">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

              <h3 className="text-3xl font-bold mb-8">
                Contact Information
              </h3>

              <div className="space-y-6">

                <div className="flex gap-4">

                  <Mail className="text-blue-500"/>

                  <div>
                    <h4>Email</h4>
                    <p className="text-gray-400">
                      meamithck@gmail.com
                    </p>
                  </div>

                </div>

                <div className="flex gap-4">

                  <Phone className="text-blue-500"/>

                  <div>
                    <h4>Phone</h4>
                    <p className="text-gray-400">
                      +91 7022067908
                      +91 9900238661 
                    </p>
                  </div>

                </div>

                <div className="flex gap-4">

                  <MapPin className="text-blue-500"/>

                  <div>
                    <h4>Location</h4>
                    <p className="text-gray-400">
                      Bengaluru, Karnataka
                    </p>
                  </div>

                </div>

              </div>

              <div className="flex gap-5 mt-10">

                <a
                  href="https://github.com/Amithck123"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
                >
                  <Github />
                </a>

                <a
                  href="https://www.linkedin.com/in/amith-c-k-7892b3364"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
                >
                  <Linkedin />
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <form
            onSubmit={handleSubmit}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl space-y-6"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-slate-800 outline-none"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-slate-800 outline-none"
              required
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-slate-800 outline-none resize-none"
              required
            />

            <button
              className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl flex items-center gap-3"
            >
              <Send size={20}/>
              Send Message
            </button>

          </form>

        </div>

      </motion.div>
    </section>
  );
}