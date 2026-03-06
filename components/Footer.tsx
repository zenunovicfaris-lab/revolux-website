import { Facebook } from "lucide-react";

const quickLinks = [
  { label: "O nama", href: "#o-nama" },
  { label: "Proizvodi", href: "#proizvodi" },
  { label: "Galerija", href: "#galerija" },
  { label: "Kontakt", href: "#kontakt" },
];

const services = [
  "ALU Prozori",
  "PVC Stolarija",
  "Ulazna i Sobna Vrata",
  "Klizni Sistemi",
];

export default function Footer() {
  return (
    <footer
      className="relative border-t"
      style={{ background: "#050505", borderColor: "rgba(255,255,255,0.05)" }}
    >
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-widest text-white">
                REVOLU<span className="text-revolux-blue">X</span>
              </span>
              <span className="text-[9px] font-medium tracking-[0.3em] text-white/25 mt-1">
                FENSTER &amp; TÜREN
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Premium rješenja za fasadne otvore. Dizajn, izolacija i sigurnost
              bez kompromisa.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://www.facebook.com/profile.php?id=61585678103851"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RevoluX Facebook"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 text-white/40 hover:text-white hover:border-revolux-blue/60 hover:bg-revolux-blue/10 transition-all duration-300"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white text-sm font-bold tracking-widest uppercase">
              Brzi Linkovi
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-2 text-gray-500 text-sm hover:text-white transition-colors duration-200"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-revolux-blue transition-all duration-300 overflow-hidden" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white text-sm font-bold tracking-widest uppercase">
              Usluge
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((service) => (
                <li key={service}>
                  <span className="group flex items-center gap-2 text-gray-500 text-sm cursor-default">
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: "#0C337C", opacity: 0.6 }}
                    />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs">
            &copy; 2026 RevoluX d.o.o. Živinice. Sva prava zadržana.
          </p>
          <p className="text-gray-600 text-xs">
            Dizajnirano s{" "}
            <span className="text-revolux-blue font-medium">preciznošću</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
