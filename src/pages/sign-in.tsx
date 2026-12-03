import { GitBranch } from "lucide-react";
import type { GetServerSideProps } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { Layout } from "@/components/layout/Layout";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { useI18n } from "@/hooks/useI18n";
import type { Text } from "@/lib/i18n";
import { getSession } from "@/lib/session";

export const getServerSideProps: GetServerSideProps = async ({ req, res, locale, defaultLocale }) => {
  res.setHeader("Cache-Control", "private, no-store");
  if (getSession(req)) {
    const prefix = locale && locale !== defaultLocale ? `/${locale}` : "";
    return { redirect: { destination: `${prefix}/admin`, permanent: false } };
  }
  return { props: {} };
};

const errors: Record<string, Text> = {
  config: [
    "Sign-in is not set up on this server yet.",
    "La connexion n’est pas encore configurée sur ce serveur.",
  ],
  state: [
    "The sign-in attempt expired or did not match. Please try again.",
    "La tentative de connexion a expiré ou ne correspond pas. Réessayez.",
  ],
  github: [
    "GitHub did not complete the sign-in. Please try again.",
    "GitHub n’a pas terminé la connexion. Réessayez.",
  ],
  denied: [
    "That GitHub account is not allowed here. This area is only for the site owner.",
    "Ce compte GitHub n’est pas autorisé ici. Cet espace est réservé au propriétaire du site.",
  ],
};

export default function SignInPage() {
  const { t } = useI18n();
  const router = useRouter();
  const key = typeof router.query.error === "string" ? router.query.error : "";
  const message = errors[key];

  return (
    <Layout
      title={["Admin sign-in", "Connexion admin"]}
      description={["Sign-in for the site owner.", "Connexion du propriétaire du site."]}
    >
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <PageHero
        eyebrow={["Admin", "Admin"]}
        lead={["Owner sign-in.", "Connexion du propriétaire."]}
        rest={[
          "This area is only for the person who runs the site. Visitors do not need an account: you can read everything, and write to me from the contact page.",
          "Cet espace est réservé à la personne qui gère le site. Les visiteurs n’ont pas besoin de compte : tout est accessible, et vous pouvez m’écrire depuis la page de contact.",
        ]}
      />
      <section className="pb-14 sm:pb-20">
        <Container>
          <div className="max-w-xl rounded-card border border-ink-100 bg-white/80 p-6 sm:p-8">
            {/* A plain link: sign-in starts on the server and goes through GitHub. */}
            <a href="/api/auth/login" className={buttonStyles({ size: "lg" })}>
              <GitBranch aria-hidden className="size-4" />
              {t(["Continue with GitHub", "Continuer avec GitHub"])}
            </a>
            <p aria-live="polite" className="mt-4 min-h-5 text-sm text-coral-500">
              {message ? t(message) : ""}
            </p>
          </div>
        </Container>
      </section>
    </Layout>
  );
}