import { Scale, Briefcase, Users, Shield, Heart, Receipt } from "lucide-react";

const services = [
  {
    icon: Scale,
    title: "Direito Civil",
    description:
      "Assessoria em contratos, responsabilidade civil, direitos do consumidor e disputas patrimoniais.",
  },
  {
    icon: Briefcase,
    title: "Direito Empresarial",
    description:
      "Consultoria jurídica para empresas, contratos comerciais, fusões, aquisições e recuperação judicial.",
  },
  {
    icon: Users,
    title: "Direito Trabalhista",
    description:
      "Defesa de empregados e empregadores, reclamatórias, acordos e consultoria preventiva.",
  },
  {
    icon: Shield,
    title: "Direito Penal",
    description:
      "Defesa criminal em todas as instâncias, habeas corpus e acompanhamento em inquéritos policiais.",
  },
  {
    icon: Heart,
    title: "Direito de Família",
    description:
      "Divórcios, guarda de filhos, pensão alimentícia, inventários e partilha de bens.",
  },
  {
    icon: Receipt,
    title: "Direito Tributário",
    description:
      "Planejamento tributário, defesa em autuações fiscais e recuperação de tributos indevidos.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-gray-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-600">
            Nossas Especialidades
          </p>
          <h2 className="font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            Áreas de Atuação
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Oferecemos serviços jurídicos completos em diversas áreas do
            direito, sempre com excelência e dedicação.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-gold-300 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy-900 transition-colors group-hover:bg-gold-500">
                <service.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-navy-900">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
