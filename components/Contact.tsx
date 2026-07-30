"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Rua das Flores, 123 – Centro, São Paulo/SP",
  },
  { icon: Phone, label: "Telefone", value: "(11) 4000-1234" },
  { icon: Mail, label: "E-mail", value: "contato@silvaassociados.com" },
  { icon: Clock, label: "Horário", value: "Segunda a Sexta, 9h às 18h" },
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const errs: Record<string, string> = {};
    const name = (data.get("name") as string) || "";
    const email = (data.get("email") as string) || "";
    const message = (data.get("message") as string) || "";

    if (name.trim().length < 2)
      errs.name = "Informe seu nome completo.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Informe um e-mail válido.";
    if (message.trim().length < 10)
      errs.message = "A mensagem deve ter ao menos 10 caracteres.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contato" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-600">
            Entre em Contato
          </p>
          <h2 className="font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            Agende sua Consulta
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Preencha o formulário ou utilize nossos canais de atendimento.
            Retornamos o mais breve possível.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-16 w-16 text-green-500" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy-900">
                  Mensagem enviada com sucesso!
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Entraremos em contato em breve.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-navy-200 px-6 py-2 text-sm font-medium text-navy-900 transition-colors hover:bg-gray-50"
                >
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-navy-500 ${
                      errors.name ? "border-red-400" : "border-gray-200"
                    }`}
                    placeholder="Seu nome"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle className="h-3 w-3" /> {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-navy-900"
                    >
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-navy-500 ${
                        errors.email ? "border-red-400" : "border-gray-200"
                      }`}
                      placeholder="seu@email.com"
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                        <AlertCircle className="h-3 w-3" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-navy-900"
                    >
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="mt-1.5 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-navy-500"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Assunto
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="mt-1.5 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-navy-500"
                  >
                    <option value="">Selecione uma área</option>
                    <option>Direito Civil</option>
                    <option>Direito Empresarial</option>
                    <option>Direito Trabalhista</option>
                    <option>Direito Penal</option>
                    <option>Direito de Família</option>
                    <option>Direito Tributário</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className={`mt-1.5 w-full resize-none rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-navy-500 ${
                      errors.message ? "border-red-400" : "border-gray-200"
                    }`}
                    placeholder="Descreva brevemente sua situação..."
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <AlertCircle className="h-3 w-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {status === "error" && (
                  <p className="flex items-center gap-1.5 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" />
                    Ocorreu um erro. Tente novamente ou ligue para (11)
                    4000-1234.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Enviar Mensagem
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact info + Map */}
          <div className="flex flex-col gap-8">
            <div className="space-y-5">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-navy-900">
                    <info.icon className="h-5 w-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      {info.label}
                    </p>
                    <p className="text-sm text-gray-600">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed */}
            <div className="flex-1 overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.8863!2d-46.6364!3d-23.5489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRua%20das%20Flores%2C%20123%20-%20Centro%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                width="100%"
                height="100%"
                style={{ minHeight: "280px", border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do escritório Silva & Associados"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
