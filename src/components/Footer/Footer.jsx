import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-16 mt-20 border-t border-white/10 bg-slate-950">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Left */}

          <div>

            <h2 className="text-3xl font-bold">
              Amith C K <span className="text-blue-500">.</span>
            </h2>

            <p className="mt-5 text-gray-400 leading-8">
              Full Stack Developer passionate about building scalable web
              applications using React, Node.js, Express.js, MongoDB and Java.
            </p>

          </div>

          {/* Middle */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <a href="#hero" className="hover:text-blue-500 transition">
                Home
              </a>

              <a href="#about" className="hover:text-blue-500 transition">
                About
              </a>

              <a href="#skills" className="hover:text-blue-500 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-blue-500 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-blue-500 transition">
                Contact
              </a>

            </div>

          </div>

          {/* Right */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Connect
            </h3>

            <div className="flex gap-4">

              <a
                href="https://github.com/Amithck123"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 transition flex items-center justify-center"
              >
                <Github />
              </a>

              <a
                href="https://www.linkedin.com/in/amith-c-k-7892b3364"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 transition flex items-center justify-center"
              >
                <Linkedin />
              </a>

              <a
                href="mailto:meamithck@gmail.com"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 transition flex items-center justify-center"
              >
                <Mail />
              </a>

            </div>

            <p className="text-gray-400 mt-6">
              Bengaluru, Karnataka
            </p>

           <div className="flex flex-col text-gray-400">
  <span>📞 +91 7022067908</span>
  <span>📞 +91 9900238661</span>
</div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400 text-center md:text-left">
            © {year} Amith C K. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-gray-400 mt-4 md:mt-0">

            Built with

            <Heart
              size={18}
              className="text-red-500 fill-red-500"
            />

            React + Tailwind CSS

          </p>

        </div>

      </div>

    </footer>
  );
}