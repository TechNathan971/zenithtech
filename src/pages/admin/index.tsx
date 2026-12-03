import type { RowDataPacket } from "mysql2";
import type { GetServerSideProps } from "next";
import Head from "next/head";
import { Layout } from "@/components/layout/Layout";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { useI18n } from "@/hooks/useI18n";
import type { Text } from "@/lib/i18n";
import { dbConfigured, getPool } from "@/lib/db";
import { getSession } from "@/lib/session";

type Stats = { messages: number; notEmailed: number; subscribers: number; unsubscribed: number };
type Props = { login: string; stats: Stats | null };

export const getServerSideProps: GetServerSideProps<Props> = async ({
  req,
  res,
  locale,
  defaultLocale,
}) => {
  res.setHeader("Cache-Control", "private, no-store");

  const session = getSession(req);
  if (!session) {
    const prefix = locale && locale !== defaultLocale ? `/${locale}` : "";
    return { redirect: { destination: `${prefix}/sign-in`, permanent: false } };
  }

  let stats: Stats | null = null;
  if (dbConfigured()) {
    try {
      const [rows] = await getPool().query<RowDataPacket[]>(
        `SELECT
           (SELECT COUNT(*) FROM contact_messages) AS messages,
           (SELECT COUNT(*) FROM contact_messages WHERE emailed = 0) AS notEmailed,
           (SELECT COUNT(*) FROM subscribers WHERE unsubscribed_at IS NULL) AS subscribers,
           (SELECT COUNT(*) FROM subscribers WHERE unsubscribed_at IS NOT NULL) AS unsubscribed`,
      );
      const row = rows[0];
      stats = {
        messages: Number(row.messages),
        notEmailed: Number(row.notEmailed),
        subscribers: Number(row.subscribers),
        unsubscribed: Number(row.unsubscribed),
      };
    } catch (error) {
      console.error("admin: could not read the counts", error);
    }
  }

  return { props: { login: session.login, stats } };
};

export default function AdminPage({ login, stats }: Props) {
  const { t } = useI18n();

  const tiles: { value: number; label: Text }[] = stats
    ? [
        { value: stats.messages, label: ["Contact messages", "Messages de contact"] },
        { value: stats.notEmailed, label: ["Messages not emailed to me", "Messages non envoyés par e-mail"] },
        { value: stats.subscribers, label: ["Active subscribers", "Abonnés actifs"] },
        { value: stats.unsubscribed, label: ["Unsubscribed", "Désabonnés"] },
      ]
    : [];

  return (
    <Layout
      title={["Admin", "Admin"]}
      description={["Private area for the site owner.", "Espace privé du propriétaire du site."]}
    >
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <PageHero
        eyebrow={["Admin", "Admin"]}
        lead={[`Signed in as ${login}.`, `Connecté en tant que ${login}.`]}
        rest={[
          "A first look at what visitors have sent. The full lists of messages and subscribers arrive in the next step.",
          "Un premier aperçu de ce que les visiteurs ont envoyé. Les listes complètes des messages et des abonnés arrivent à l’étape suivante.",
        ]}
      />
      <section className="pb-14 sm:pb-20">
        <Container>
          {stats ? (
            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {tiles.map((tile) => (
                <div
                  key={t(tile.label)}
                  className="flex flex-col-reverse gap-1 rounded-card border border-ink-100 bg-white/80 p-6"
                >
                  <dt className="text-sm text-ink-600">{t(tile.label)}</dt>
                  <dd className="text-4xl font-medium tracking-tight text-ink-950 tabular-nums">
                    {tile.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="rounded-card border border-coral-400/40 bg-coral-400/10 p-6 text-ink-800">
              {t([
                "The database could not be read. Check that it is running and that the DB_ settings are correct.",
                "La base de données n’a pas pu être lue. Vérifiez qu’elle tourne et que les réglages DB_ sont corrects.",
              ])}
            </p>
          )}

          <form method="post" action="/api/auth/logout" className="mt-10">
            <button type="submit" className={buttonStyles({ variant: "secondary" })}>
              {t(["Sign out", "Se déconnecter"])}
            </button>
          </form>
        </Container>
      </section>
    </Layout>
  );
}