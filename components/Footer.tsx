import { Scale } from "lucide-react";
import { LinkedInIcon, InstagramIcon, FacebookIcon } from "./SocialIcons";

const quickLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#equipe", label: "Equipe" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

const socialLinks = [
  { icon: LinkedInIcon, label: "LinkedIn" },
  { icon: InstagramIcon, label: "Instagram" },
  { icon: FacebookIcon, label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Scale className="h-7 w-7 text-gold-500" />
              <span className="font-serif text-lg font-semibold text-white">
                Silva <span className="text-gold-500">&</span> Associados
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Escritório de advocacia com mais de 20 anos de experiência,
              oferecendo soluções jurídicas personalizadas com ética e
              excelência.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-gold-500"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li>Rua das Flores, 123 – Centro</li>
              <li>São Paulo/SP</li>
              <li>(11) 4000-1234</li>
              <li>contato@silvaassociados.com</li>
            </ul>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-gray-400 transition-colors hover:bg-gold-500 hover:text-navy-900"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-navy-800 pt-8 text-center">
          <p className="text-xs text-gray-500">
            © 2026 Silva &amp; Associados – Advocacia Especializada. Todos os direitos
            reservados. OAB/SP 123.456
          </p>
        </div>
      </div>
    </footer>
  );
}
