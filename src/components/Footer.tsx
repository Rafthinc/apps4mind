import { Mail, Linkedin, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">🧠</span>
              </div>
              <span className="text-xl">Apps4mind Dev</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Specialized web development for mental health professionals
            </p>
            <p className="text-teal-400 text-sm">
              Web development · Psychology · Nutrition
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-4 text-slate-400">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-4 text-slate-400">
              Get in Touch
            </h3>
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-4 h-4 text-teal-400" />
              <a
                href="mailto:psihoterapiieficiente@gmail.com"
                className="text-sm text-slate-300 hover:text-teal-400 transition-colors"
              >
                psihoterapiieficiente@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                fill="currentColor"
                className="w-4 h-4 text-teal-400"
              >
                <path d="M16.002 3C9.374 3 4 8.374 4 15.002c0 2.65.858 5.1 2.315 7.1L5 29l7.15-1.27A12.9 12.9 0 0 0 16 27c6.628 0 12.002-5.374 12.002-11.998C28.002 8.374 22.63 3 16.002 3zm0 22.998a10.93 10.93 0 0 1-5.6-1.547l-.4-.237-4.247.753.78-4.126-.26-.424A10.91 10.91 0 0 1 5.002 15c0-6.065 4.935-11 11-11s11 4.935 11 11-4.935 10.998-11 10.998zm5.742-8.257c-.313-.157-1.858-.917-2.146-1.02-.287-.104-.497-.157-.707.157-.208.313-.81 1.02-.994 1.23-.183.208-.366.235-.679.078-.313-.157-1.32-.486-2.515-1.55-.93-.83-1.558-1.854-1.742-2.167-.183-.313-.02-.482.138-.64.142-.142.313-.366.47-.55.157-.183.208-.313.313-.522.104-.208.052-.392-.026-.55-.078-.157-.707-1.705-.97-2.337-.255-.61-.516-.528-.707-.538a12.51 12.51 0 0 0-.603-.01c-.208 0-.55.078-.84.392-.287.313-1.096 1.07-1.096 2.61 0 1.54 1.12 3.027 1.278 3.235.157.208 2.204 3.362 5.34 4.716.747.322 1.33.514 1.784.657.75.238 1.434.205 1.973.124.602-.09 1.858-.76 2.122-1.49.26-.73.26-1.357.183-1.49-.078-.13-.287-.208-.6-.365z" />
              </svg>

              <a
                href="https://wa.me/407########"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-300 hover:text-teal-400 transition-colors"
              >
                WhatsApp Contact: +40723179552
              </a>
            </div>
            <div className="flex gap-4">
              <a
                href="www.linkedin.com/in/rosu-adrian-francois-71385b158"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="www.linkedin.com/in/rosu-adrian-francois-71385b158"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="www.linkedin.com/in/rosu-adrian-francois-71385b158"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Apps4mind Dev. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
