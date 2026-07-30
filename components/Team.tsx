import { LinkedInIcon } from "./SocialIcons";

const team = [
  {
    name: "Dr. Carlos Silva",
    role: "Sócio Fundador",
    specialty: "Direito Empresarial",
    initials: "CS",
    bio: "Mais de 25 anos de experiência em direito empresarial e societário.",
  },
  {
    name: "Dra. Mariana Costa",
    role: "Sócia",
    specialty: "Direito de Família",
    initials: "MC",
    bio: "Especialista em direito de família e sucessões, com mestrado em Direito Civil.",
  },
  {
    name: "Dr. Rafael Mendes",
    role: "Advogado Sênior",
    specialty: "Direito Penal",
    initials: "RM",
    bio: "Defensor criminal com ampla experiência em tribunais do júri e crimes econômicos.",
  },
  {
    name: "Dra. Juliana Santos",
    role: "Advogada",
    specialty: "Direito Tributário",
    initials: "JS",
    bio: "Especialista em planejamento tributário e contencioso fiscal.",
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-600">
            Nosso Time
          </p>
          <h2 className="font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            Profissionais Experientes
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Nossa equipe é formada por advogados dedicados e especializados,
            prontos para oferecer a melhor assessoria jurídica.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="group rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all hover:shadow-lg"
            >
              {/* Avatar */}
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-navy-900 transition-colors group-hover:bg-gold-500">
                <span className="font-serif text-2xl font-semibold text-white">
                  {member.initials}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-lg font-semibold text-navy-900">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-gold-600">
                {member.role}
              </p>
              <p className="mt-1 text-xs text-gray-500">{member.specialty}</p>
              <p className="mt-4 text-xs leading-relaxed text-gray-600">
                {member.bio}
              </p>

              <a
                href="#"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-navy-700 transition-colors hover:text-gold-600"
                aria-label={`LinkedIn de ${member.name}`}
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
