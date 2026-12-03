import { useRouter } from "next/router";
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { useI18n } from "@/hooks/useI18n";

type Status = "idle" | "working" | "done" | "error";

export default function UnsubscribePage() {
  const { t } = useI18n();
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");

  const token = typeof router.query.token === "string" ? router.query.token : "";
  const missing = router.isReady && !token;

  const confirm = async () => {
    setStatus("working");
    try {
      const response = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Layout
      title={["Unsubscribe", "Se désabonner"]}
      description={["Stop receiving the newsletter.", "Ne plus recevoir la newsletter."]}
    >
      <PageHero
        eyebrow={["Newsletter", "Newsletter"]}
        lead={["Unsubscribe.", "Se désabonner."]}
        rest={[
          "Confirm below and you will not receive any more emails.",
          "Confirmez ci-dessous et vous ne recevrez plus d’e-mails.",
        ]}
      />
      <section className="pb-14 sm:pb-20">
        <Container>
          <div className="max-w-xl rounded-card border border-ink-100 bg-white/80 p-6 sm:p-8">
            {missing && (
              <p className="text-ink-700">
                {t([
                  "This link is incomplete. Please use the unsubscribe link from the email you received.",
                  "Ce lien est incomplet. Utilisez le lien de désabonnement de l’e-mail reçu.",
                ])}
              </p>
            )}

            {!missing && status !== "done" && (
              <>
                <button
                  type="button"
                  onClick={confirm}
                  disabled={!router.isReady || status === "working"}
                  className={buttonStyles({ size: "lg" })}
                >
                  {status === "working"
                    ? t(["Working…", "En cours…"])
                    : t(["Confirm unsubscribe", "Confirmer le désabonnement"])}
                </button>
                {status === "error" && (
                  <p aria-live="polite" className="mt-4 text-sm text-coral-500">
                    {t([
                      "This link did not work. It may be old or incomplete.",
                      "Ce lien n’a pas fonctionné. Il est peut-être ancien ou incomplet.",
                    ])}
                  </p>
                )}
              </>
            )}

            {status === "done" && (
              <p aria-live="polite" className="text-lg font-medium text-emerald-700">
                {t([
                  "You are unsubscribed. Sorry to see you go.",
                  "Vous êtes désabonné. Au revoir et merci.",
                ])}
              </p>
            )}
          </div>
        </Container>
      </section>
    </Layout>
  );
}
