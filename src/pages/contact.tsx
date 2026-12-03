import { Briefcase, Check, Code, Mail, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Layout } from "@/components/layout/Layout";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { services } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { useI18n } from "@/hooks/useI18n";
import type { Text } from "@/lib/i18n";

type Channel = { icon: LucideIcon; label: Text; value: string; href: string };
type Status = "idle" | "sending" | "done" | "busy" | "error";

const field =
  "mt-2 w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-400";

export default function ContactPage() {
  const { locale, t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const topics: Text[] = [
    ...services.map((service) => service.title),
    ["Something else", "Autre chose"],
  ];

  const digits = profile.phone.replace(/\D/g, "");
  const channels: Channel[] = [
    {
      icon: Mail,
      label: ["Email", "E-mail"],
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    ...(digits
      ? [
          {
            icon: MessageCircle,
            label: "WhatsApp" as Text,
            value: profile.phone,
            href: `https://wa.me/${digits}`,
          },
        ]
      : []),
    ...(profile.linkedin
      ? [
          {
            icon: Briefcase,
            label: "LinkedIn" as Text,
            value: profile.linkedin,
            href: profile.linkedin,
          },
        ]
      : []),
    { icon: Code, label: "GitHub", value: profile.github, href: profile.github },
  ];

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic: t(topics[topicIndex]),
          message,
          website,
          locale,
        }),
      });
      if (response.ok) {
        setStatus("done");
        setName("");
        setEmail("");
        setMessage("");
        setTopicIndex(0);
      } else if (response.status === 429) {
        setStatus("busy");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Layout
      title={["Contact", "Contact"]}
      description={[
        "Write to me about a project, a question or a custom consult.",
        "Écrivez-moi pour un projet, une question ou une consultation sur mesure.",
      ]}
    >
      <PageHero
        eyebrow={["Contact", "Contact"]}
        lead={["Let’s talk.", "Parlons-en."]}
        rest={[
          "Write to me about a project, a question or a custom consult.",
          "Écrivez-moi pour un projet, une question ou une consultation sur mesure.",
        ]}
      />

      <section className="pb-14 sm:pb-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <ul className="space-y-4">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.href}>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-card border border-ink-100 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink-950">{t(channel.label)}</span>
                        <span className="block truncate text-sm text-ink-600">{channel.value}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {status === "done" ? (
              <div className="rounded-card border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
                <span className="grid size-12 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check aria-hidden className="size-6" />
                </span>
                <h2 className="mt-5 text-xl font-semibold text-ink-950">
                  {t(["Message sent. Thank you!", "Message envoyé. Merci !"])}
                </h2>
                <p className="mt-2 text-ink-700">
                  {t([
                    "I’ll read it and reply to the email address you gave.",
                    "Je le lirai et répondrai à l’adresse e-mail que vous avez indiquée.",
                  ])}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className={`${buttonStyles({ variant: "secondary" })} mt-6`}
                >
                  {t(["Send another message", "Envoyer un autre message"])}
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="relative rounded-card border border-ink-100 bg-white/90 p-6 sm:p-8"
              >
                <h2 className="text-xl font-semibold text-ink-950">
                  {t(["Send a message", "Envoyer un message"])}
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-ink-950">
                    {t(["Your name", "Votre nom"])}
                    <input
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={field}
                    />
                  </label>
                  <label className="block text-sm font-medium text-ink-950">
                    {t(["Your email", "Votre e-mail"])}
                    <input
                      required
                      type="email"
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={field}
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm font-medium text-ink-950">
                  {t(["What is it about?", "De quoi s’agit-il ?"])}
                  <select
                    value={topicIndex}
                    onChange={(e) => setTopicIndex(Number(e.target.value))}
                    className={field}
                  >
                    {topics.map((topic, index) => (
                      <option key={index} value={index}>
                        {t(topic)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="mt-5 block text-sm font-medium text-ink-950">
                  {t(["Your message", "Votre message"])}
                  <textarea
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t([
                      "What you want to build or fix, the tools you use, your deadline…",
                      "Ce que vous voulez construire ou corriger, les outils utilisés, votre échéance…",
                    ])}
                    className={`${field} resize-none`}
                  />
                </label>

                {/* Hidden field for bots: people never see it or fill it in. */}
                <div aria-hidden className="absolute -left-[9999px]">
                  <label>
                    Website
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </label>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={buttonStyles({ size: "lg" })}
                  >
                    {status === "sending"
                      ? t(["Sending…", "Envoi…"])
                      : t(["Send message", "Envoyer le message"])}
                  </button>
                  <p className="text-xs text-ink-500">
                    {t([
                      "Your name, email and message are stored so I can reply.",
                      "Votre nom, e-mail et message sont conservés pour que je puisse répondre.",
                    ])}
                  </p>
                </div>

                <p aria-live="polite" className="mt-4 text-sm">
                  {status === "busy" && (
                    <span className="text-coral-500">
                      {t([
                        "Too many messages in a short time. Please wait a few minutes.",
                        "Trop de messages en peu de temps. Patientez quelques minutes.",
                      ])}
                    </span>
                  )}
                  {status === "error" && (
                    <span className="text-coral-500">
                      {t([
                        "The message could not be sent. Please check the fields, or write to me directly at ",
                        "Le message n’a pas pu être envoyé. Vérifiez les champs, ou écrivez-moi directement à ",
                      ])}
                      <a href={`mailto:${profile.email}`} className="font-medium underline">
                        {profile.email}
                      </a>
                      .
                    </span>
                  )}
                </p>
              </form>
            )}
          </div>
        </Container>
      </section>
    </Layout>
  );
}
