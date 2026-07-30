import { CheckCircle2 } from "lucide-react";

const values = [
  "Atendimento personalizado e confidencial",
  "Equipe especializada em múltiplas áreas",
  "Mais de 500 casos resolvidos com êxito",
  "Transparência em todas as etapas do processo",
];

const stats = [
  { value: "20+", label: "Anos de Experiência" },
  { value: "500+", label: "Casos Resolvidos" },
  { value: "300+", label: "Clientes Atendidos" },
  { value: "98%", label: "Satisfação" },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text column */}
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-600">
              Sobre o Escritório
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
              Tradição jurídica com
              <br />
              visão moderna
            </h2>
            <p className="mt-6 text-base leading-relaxed text-gray-600">
              Fundado em 2004, o Silva &amp; Associados é um escritório de
              advocacia que combina a tradição jurídica com uma abordagem
              moderna e estratégica. Nossa missão é oferecer soluções legais
              eficientes, sempre pautadas pela ética e pelo compromisso com os
              interesses de nossos clientes.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Atuamos em diversas áreas do direito, com uma equipe de
              advogados experientes e dedicados, prontos para enfrentar os
              desafios mais complexos.
            </p>

            <ul className="mt-8 space-y-3">
              {values.map((value) => (
                <li key={value} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-500" />
                  <span className="text-sm text-gray-700">{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats column */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-8 text-center shadow-sm"
              >
                <p className="font-serif text-4xl font-bold text-navy-900">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
