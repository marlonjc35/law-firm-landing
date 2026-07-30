import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "O escritório demonstrou total comprometimento com o nosso caso. A equipe foi atenciosa, profissional e conseguiu um resultado excelente para a nossa empresa.",
    name: "Roberto Almeida",
    caseType: "Caso Empresarial",
  },
  {
    text: "Profissionalismo e atenção em cada detalhe. Fui muito bem assessorada durante todo o processo de divórcio, sempre com transparência e cuidado.",
    name: "Ana Paula Ferreira",
    caseType: "Caso de Família",
  },
  {
    text: "Recuperei meus direitos graças à dedicação da equipe. Recomendo a todos que buscam um escritório sério e comprometido com os clientes.",
    name: "João Carlos Lima",
    caseType: "Caso Trabalhista",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="bg-navy-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-500">
            Depoimentos
          </p>
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            O que nossos clientes dizem
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-navy-800 p-8 shadow-lg"
            >
              <Quote className="h-8 w-8 text-gold-500" />
              <p className="mt-4 text-sm leading-relaxed text-gray-300">
                {t.text}
              </p>
              <div className="mt-6 border-t border-navy-700 pt-4">
                <p className="font-serif text-base font-semibold text-white">
                  {t.name}
                </p>
                <p className="text-xs text-gold-500">{t.caseType}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
