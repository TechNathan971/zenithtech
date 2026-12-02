import clsx from "clsx";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { FaqList, Timeline } from "@/components/pages/ProjectDepth";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionNav, type SectionLink } from "@/components/ui/SectionNav";
import { ToolLogoImg } from "@/components/ui/ToolLogoImg";
import { heroLogos } from "@/data/customers";
import { guides, type Guide } from "@/data/guides";
import { projects, services, type Project } from "@/data/portfolio";
import { serviceDepth } from "@/data/serviceDepth";
import { serviceDetails } from "@/data/serviceDetails";
import { projectArt, projectHighlights } from "@/data/showcase";
import { useI18n } from "@/hooks/useI18n";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-medium tracking-tight text-ink-950 sm:text-3xl">{children}</h2>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { t } = useI18n();
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  const depth = serviceDepth[slug];

  const sections = useMemo<SectionLink[]>(() => {
    if (!depth || !detail) return [];
    const all: (SectionLink & { show: boolean })[] = [
      { id: "overview", label: ["What you get", "Ce que vous obtenez"], show: true },
      { id: "process", label: ["How it works", "Comment ça se passe"], show: true },
      { id: "tools", label: ["Tools", "Outils"], show: depth.tools.length > 0 },
      { id: "proof", label: ["Proof", "Preuves"], show: detail.proof.length > 0 },
      { id: "pricing", label: ["Pricing", "Tarifs"], show: true },
      { id: "guides", label: ["Free guides", "Guides gratuits"], show: depth.guides.length > 0 },
      { id: "faq", label: ["Questions", "Questions"], show: true },
      { id: "start", label: ["Get started", "Démarrer"], show: true },
    ];
    return all.filter((entry) => entry.show).map(({ id, label }) => ({ id, label }));
  }, [depth, detail]);

  if (!service || !detail || !depth) return null;

  const proof = detail.proof
    .map((projectSlug) => projects.find((p) => p.slug === projectSlug))
    .filter((p): p is Project => Boolean(p));

  const relatedGuides = depth.guides
    .map((guideSlug) => guides.find((g) => g.slug === guideSlug))
    .filter((g): g is Guide => Boolean(g));

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <Layout title={service.title} description={service.summary}>
      <PageHero eyebrow={["Service", "Service"]} lead={service.title} rest={service.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/get-started" size="lg" arrow>
            {t(["Start a project", "Démarrer un projet"])}
          </Button>
          <Button href="/pricing" size="lg" variant="secondary">
            {t(["See how I charge", "Voir mes tarifs"])}
          </Button>
        </div>
      </PageHero>

      <section className="border-t border-ink-100 py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[13rem_1fr]">
            <SectionNav sections={sections} />

            <div className="min-w-0 space-y-24">
              <div id="overview" className="scroll-mt-28">
                <Heading>{t(["What you get", "Ce que vous obtenez"])}</Heading>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {detail.gets.map((item) => (
                    <li
                      key={t(item)}
                      className="flex gap-3 rounded-card border border-ink-100 bg-white/80 p-5 text-ink-800"
                    >
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                      {t(item)}
                    </li>
                  ))}
                </ul>

                <p className="mt-14 text-xl font-semibold text-ink-950">
                  {t(["A good fit if…", "Un bon choix si…"])}
                </p>
                <ul className="mt-5 space-y-3">
                  {depth.fit.map((item) => (
                    <li key={t(item)} className="flex gap-3 text-lg text-ink-700">
                      <span
                        aria-hidden
                        className="mt-3 size-1.5 shrink-0 rounded-full bg-brand-600"
                      />
                      {t(item)}
                    </li>
                  ))}
                </ul>

                <p className="mt-14 text-xl font-semibold text-ink-950">
                  {t(["What changes", "Ce qui change"])}
                </p>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div className="rounded-card border border-coral-400/40 bg-coral-400/10 p-6">
                    <p className="text-sm font-semibold tracking-widest text-coral-500 uppercase">
                      {t(["Before", "Avant"])}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {depth.shift.before.map((item) => (
                        <li key={t(item)} className="flex gap-3 text-ink-800">
                          <X aria-hidden className="mt-1 size-4 shrink-0 text-coral-500" />
                          {t(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-card border border-brand-200 bg-brand-50/70 p-6">
                    <p className="text-sm font-semibold tracking-widest text-brand-700 uppercase">
                      {t(["After", "Après"])}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {depth.shift.after.map((item) => (
                        <li key={t(item)} className="flex gap-3 text-ink-800">
                          <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                          {t(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div id="process" className="scroll-mt-28">
                <Heading>{t(["How it works", "Comment ça se passe"])}</Heading>
                <p className="mt-2 mb-8 text-sm text-ink-500">
                  {t([
                    "The steps for this service, in order.",
                    "Les étapes de ce service, dans l’ordre.",
                  ])}
                </p>
                <Timeline phases={depth.process} />
              </div>

              {depth.tools.length > 0 && (
                <div id="tools" className="scroll-mt-28">
                  <Heading>{t(["Tools I use for this", "Les outils que j’utilise"])}</Heading>
                  <ul className="mt-8 grid gap-4 md:grid-cols-2">
                    {depth.tools.map((entry) => {
                      const logo = heroLogos.find((item) => item.title === entry.tool);
                      const body = (
                        <>
                          <div className="flex items-center gap-3">
                            {logo && (
                              <ToolLogoImg slug={logo.slug} className="size-6 object-contain" />
                            )}
                            <p className="text-lg font-semibold text-ink-950">{entry.tool}</p>
                          </div>
                          <p className="mt-2 text-ink-700">{t(entry.why)}</p>
                          {logo && (
                            <span className="mt-3 inline-block text-sm font-semibold text-brand-600 group-hover:text-brand-800">
                              {t(["About this tool", "À propos de cet outil"])} →
                            </span>
                          )}
                        </>
                      );
                      const cardClass =
                        "group block h-full rounded-card border border-ink-100 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card";
                      return (
                        <li key={entry.tool}>
                          {logo ? (
                            <Link href={`/stack/${logo.slug}`} className={cardClass}>
                              {body}
                            </Link>
                          ) : (
                            <div className={cardClass}>{body}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {proof.length > 0 && (
                <div id="proof" className="scroll-mt-28">
                  <Heading>{t(["Proof from my work", "La preuve par mon travail"])}</Heading>
                  <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {proof.map((project) => {
                      const highlight = projectHighlights[project.slug];
                      return (
                        <li key={project.slug}>
                          <Link
                            href={`/work/${project.slug}`}
                            className="group block h-full overflow-hidden rounded-card border border-ink-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                          >
                            <div
                              className={clsx(
                                "p-5 text-white",
                                projectArt[project.slug] ?? "bg-brand-600",
                              )}
                            >
                              <p className="font-semibold">{project.name}</p>
                              {highlight && (
                                <>
                                  <p className="mt-4 text-3xl font-semibold tabular-nums">
                                    {t(highlight.value)}
                                  </p>
                                  <p className="text-sm text-white/85">{t(highlight.label)}</p>
                                </>
                              )}
                            </div>
                            <div className="p-5">
                              <p className="line-clamp-3 text-[15px] text-ink-700">
                                {t(project.summary)}
                              </p>
                              <span className="mt-3 inline-block text-sm font-semibold text-brand-600 group-hover:text-brand-800">
                                {t(["Read the story", "Lire l’histoire"])}
                              </span>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div id="pricing" className="scroll-mt-28">
                <Heading>{t(["How pricing works", "Comment fonctionnent les tarifs"])}</Heading>
                <p className="mt-4 max-w-2xl text-lg text-ink-700">
                  {t([
                    "Work is priced per project: we agree what is included, then one fixed price. For anything unusual, we start with a custom consultation.",
                    "Le travail est facturé par projet : nous convenons de ce qui est inclus, puis d’un prix fixe. Pour tout cas particulier, nous commençons par une consultation sur mesure.",
                  ])}
                </p>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  <div className="rounded-card border border-ink-100 bg-white/80 p-6">
                    <p className="font-semibold text-ink-950">
                      {t(["Usually included", "En général inclus"])}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {depth.priceCovers.map((item) => (
                        <li key={t(item)} className="flex gap-3 text-ink-700">
                          <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-600" />
                          {t(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-card border border-ink-100 bg-white/80 p-6">
                    <p className="font-semibold text-ink-950">
                      {t(["What moves the price", "Ce qui fait varier le prix"])}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {depth.priceMoves.map((item) => (
                        <li key={t(item)} className="flex gap-3 text-ink-700">
                          <span
                            aria-hidden
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink-400"
                          />
                          {t(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/pricing" variant="secondary">
                    {t(["See the pricing page", "Voir la page des tarifs"])}
                  </Button>
                  <Button href="/contact" variant="secondary">
                    {t(["Ask for a custom consultation", "Demander une consultation sur mesure"])}
                  </Button>
                </div>
              </div>

              {relatedGuides.length > 0 && (
                <div id="guides" className="scroll-mt-28">
                  <Heading>
                    {t(["Free guides to start with", "Des guides gratuits pour commencer"])}
                  </Heading>
                  <ul className="mt-8 grid gap-5 md:grid-cols-3">
                    {relatedGuides.map((guide) => (
                      <li key={guide.slug}>
                        <Link
                          href={`/learn/guides/${guide.slug}`}
                          className="group flex h-full flex-col rounded-card border border-ink-100 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                        >
                          <span className="w-fit rounded-full bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-700">
                            {t(guide.level)} · {guide.minutes} min
                          </span>
                          <p className="mt-4 font-semibold text-ink-950">{t(guide.title)}</p>
                          <p className="mt-2 text-sm text-ink-600">{t(guide.summary)}</p>
                          <span className="mt-auto pt-4 text-sm font-semibold text-brand-600 group-hover:text-brand-800">
                            {t(["Open the guide", "Ouvrir le guide"])} →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div id="faq" className="scroll-mt-28">
                <Heading>{t(["Questions people ask", "Questions fréquentes"])}</Heading>
                <div className="mt-8">
                  <FaqList items={depth.faq} />
                </div>
              </div>

              <div id="start" className="scroll-mt-28">
                <div className="rounded-card bg-ink-50 p-6 sm:p-10">
                  <p className="text-2xl font-medium tracking-tight text-ink-950">
                    {t(["Ready to talk about it?", "Prêt à en parler ?"])}
                  </p>
                  <p className="mt-2 max-w-xl text-ink-600">
                    {t([
                      "Tell me what you need and what you already have. I will reply with a clear scope.",
                      "Dites-moi ce dont vous avez besoin et ce que vous avez déjà. Je répondrai avec un périmètre clair.",
                    ])}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href="/get-started" arrow>
                      {t(["Start a project", "Démarrer un projet"])}
                    </Button>
                    <Button href="/contact" variant="secondary">
                      {t(["Contact me", "Me contacter"])}
                    </Button>
                  </div>
                </div>

                <p className="mt-14 text-xl font-semibold text-ink-950">
                  {t(["Other services", "Autres services"])}
                </p>
                <ul className="mt-5 grid gap-4 md:grid-cols-3">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/services/${other.slug}`}
                        className="group block h-full rounded-card border border-ink-100 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                      >
                        <p className="font-semibold text-ink-950">{t(other.title)}</p>
                        <p className="mt-2 line-clamp-3 text-sm text-ink-600">{t(other.summary)}</p>
                        <span className="mt-3 inline-block text-sm font-semibold text-brand-600 group-hover:text-brand-800">
                          {t(["Learn more", "En savoir plus"])} →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
