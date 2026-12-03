import { useState } from "react";
import type { FormEvent } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { useI18n } from "@/hooks/useI18n";

type Status = "idle" | "sending" | "done" | "invalid" | "busy" | "error";

export function NewsletterForm() {
  const { locale, t } = useI18n();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, locale }),
      });
      if (response.ok) {
        setStatus("done");
        setEmail("");
      } else if (response.status === 400) {
        setStatus("invalid");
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
    <form onSubmit={onSubmit} noValidate className="relative">
      <label htmlFor="newsletter-email" className="block text-sm font-medium text-ink-950">
        {t(["Get notes from the field", "Recevez des notes du terrain"])}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "sending") setStatus("idle");
          }}
          placeholder={t(["Enter your email", "Entrez votre e-mail"])}
          className="h-12 w-full rounded-lg border border-ink-200 bg-white px-4 text-ink-900 placeholder:text-ink-400 sm:max-w-sm"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonStyles({ size: "lg" })}
        >
          {t(["Continue", "Continuer"])}
        </button>
      </div>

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

      <p aria-live="polite" className="mt-3 min-h-5 text-sm">
        {status === "done" && (
          <span className="text-emerald-700">
            {t(["Thanks, you’re on the list.", "Merci, vous êtes inscrit."])}
          </span>
        )}
        {status === "invalid" && (
          <span className="text-coral-500">
            {t([
              "That email doesn’t look right. Please check it and try again.",
              "Cet e-mail ne semble pas valide. Vérifiez-le et réessayez.",
            ])}
          </span>
        )}
        {status === "busy" && (
          <span className="text-coral-500">
            {t(["Too many tries. Please wait a while.", "Trop d’essais. Patientez un moment."])}
          </span>
        )}
        {status === "error" && (
          <span className="text-coral-500">
            {t([
              "Something went wrong on my side. Please try again later.",
              "Un problème est survenu de mon côté. Réessayez plus tard.",
            ])}
          </span>
        )}
      </p>
      <p className="text-xs text-ink-500">
        {t([
          "Occasional updates on DevOps, new projects and what I’m learning. Unsubscribe any time.",
          "Des nouvelles occasionnelles sur le DevOps, les nouveaux projets et ce que j’apprends. Désabonnement à tout moment.",
        ])}
      </p>
    </form>
  );
}
