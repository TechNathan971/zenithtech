import clsx from "clsx";
import { Camera, Languages, Quote } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { FaqList } from "@/components/pages/ProjectDepth";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionNav, type SectionLink } from "@/components/ui/SectionNav";
import { ToolLogoImg } from "@/components/ui/ToolLogoImg";
import { aboutFaq, milestones, principles, skillGroups, story } from "@/data/aboutDepth";
import { customerHref, heroLogos } from "@/data/customers";
import {
  dailyTools,
  education,
  projects,
  services,
  testimonials,
  writing,
  yearsInTech,
} from "@/data/portfolio";
import { projectArt, projectHighlights } from "@/data/showcase";
import { useI18n } from "@/hooks/useI18n";
import type { Text } from "@/lib/i18n";

const sections: SectionLink[] = [
  { id: "story", label: ["My story", "Mon parcours"] },
  { id: "milestones", label: ["Milestones", "Étapes"] },
  { id: "skills", label: ["Skills", "Compétences"] },
  { id: "principles", label: ["Principles", "Principes"] },
  { id: "work", label: ["Selected work", "Travaux choisis"] },
  { id: "education", label: ["Education", "Formation"] },
  { id: "languages", label: ["Languages", "Langues"] },
  { id: "faq", label: ["Questions", "Questions"] },
  { id: "contact", label: ["Get in touch", "Me contacter"] },
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-medium tracking-tight text-ink-950 sm:text-3xl">{children}</h2>
  );
}

function AboutPhoto() {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={(img) => {
          if (img && img.complete && img.naturalWidth === 0) setFailed(true);
        }}
        src="/images/me-banner.jpg"
        alt=""
        onError={() => setFailed(true)}
        className="aspect-[4/5] w-full max-w-sm rounded-card object-cover object-right shadow-card"
      />
    );
  }

  return (
    <div className="grid aspect-[4/5] w-full max-w-sm place-items-center rounded-card border-2 border-dashed border-ink-200 bg-white/70 p-6 text-center">
      <div>
        <Camera aria-hidden className="mx-auto size-10 text-ink-400" />
        <p className="mt-4 font-semibold text-ink-950">
          {t(["Your photo goes here", "Votre photo va ici"])}
        </p>
        <code className="mt-2 inline-block rounded bg-ink-100 px-1.5 py-0.5 text-[11px] text-ink-700">
          public/images/me-banner.jpg
        </code>
      </div>
    </div>
  );
}

const facts: { value: string; label: Text }[] = [
  { value: `${yearsInTech}+`, label: ["years in tech", "ans dans la tech"] },
  { value: String(projects.length), label: ["featured projects", "projets phares"] },
  { value: String(services.length), label: ["services offered", "services proposés"] },
  { value: String(education.year), label: education.degree },
];

export default function AboutPage() {
  const { t } = useI18n();
  const thesis = writing[0];
  const testimonial = testimonials[0];

  return (
    <Layout
      title={["About", "À propos"]}
      description={[
        "A DevOps engineer and full-stack developer with six years in tech.",
        "Un ingénieur DevOps et développeur full-stack avec six ans dans la tech.",
      ]}
    >
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold tracking-widest text-brand-600 uppercase">
                {t(["About", "À propos"])}
              </p>
              <h1 className="mt-3 max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-[2.75rem]">
                <span className="text-ink-950">
                  {t([
                    "I’m a DevOps engineer and full-stack developer.",
                    "Je suis ingénieur DevOps et développeur full-stack.",
                  ])}
                </span>{" "}
                <span className="text-ink-500">
                  {t([
                    "Six years in tech, building the pipelines, servers and apps that carry software from commit to production.",
                    "Six ans dans la tech, à construire les pipelines, serveurs et applications qui portent un logiciel du commit à la production.",
                  ])}
                </span>
              </h1>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact" size="lg" arrow>
                  {t(["Contact me", "Me contacter"])}
                </Button>
                <Button href="/work" size="lg" variant="secondary">
                  {t(["See my work", "Voir mes travaux"])}
                </Button>
              </div>
            </div>
            <div className="lg:justify-self-end">
              <AboutPhoto />
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 border-y border-ink-100 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.value} className="flex flex-col-reverse gap-1 px-3 py-8 text-center">
                <dt className="text-sm text-ink-600">{t(fact.label)}</dt>
                <dd className="text-4xl font-medium tracking-tight text-ink-950 tabular-nums">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-ink-100 py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[13rem_1fr]">
            <SectionNav sections={sections} />

            <div className="min-w-0 space-y-24">
              <div id="story" className="scroll-mt-28">
                <Heading>{t(["My story", "Mon parcours"])}</Heading>
                <div className="mt-6 max-w-2xl space-y-5">
                  {story.map((paragraph) => (
                    <p key={t(paragraph)} className="text-lg leading-relaxed text-ink-700">
                      {t(paragraph)}
                    </p>
                  ))}
                </div>
              </div>

              <div id="milestones" className="scroll-mt-28">
                <Heading>{t(["Milestones", "Étapes"])}</Heading>
                <ol className="mt-8 divide-y divide-ink-100 rounded-card border border-ink-100 bg-white/80">
                  {milestones.map((milestone) => (
                    <li
                      key={t(milestone.title)}
                      className="grid gap-2 p-5 transition-colors hover:bg-brand-50/40 md:grid-cols-[9rem_1fr] md:gap-8"
                    >
                      <p className="text-sm font-semibold text-brand-700">{t(milestone.when)}</p>
                      <div>
                        <p className="font-semibold text-ink-950">{t(milestone.title)}</p>
                        <p className="mt-1 text-ink-700">{t(milestone.text)}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div id="skills" className="scroll-mt-28">
                <Heading>{t(["Skills and tools", "Compétences et outils"])}</Heading>
                <div className="mt-8 space-y-5">
                  {skillGroups.map((group) => (
                    <div
                      key={t(group.title)}
                      className="rounded-card border border-ink-100 bg-white/80 p-6"
                    >
                      <p className="text-lg font-semibold text-ink-950">{t(group.title)}</p>
                      <p className="mt-1 text-ink-600">{t(group.text)}</p>
                      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {group.tools.map((tool) => {
                          const logo = heroLogos.find((entry) => entry.title === tool);
                          const content = (
                            <>
                              {logo && (
                                <ToolLogoImg
                                  slug={logo.slug}
                                  className="size-6 shrink-0 object-contain"
                                />
                              )}
                              <span className="truncate text-sm font-medium text-ink-700">
                                {tool}
                              </span>
                            </>
                          );
                          const itemClass =
                            "group flex items-center gap-3 rounded-lg border border-ink-100 bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card";
                          return (
                            <li key={tool}>
                              {logo ? (
                                <Link href={customerHref(logo.slug)} className={itemClass}>
                                  {content}
                                </Link>
                              ) : (
                                <div className={itemClass}>{content}</div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm text-ink-600">
                  <span className="font-semibold text-ink-950">
                    {t(["Every day: ", "Au quotidien : "])}
                  </span>
                  {dailyTools.join(", ")}
                </p>
              </div>

              <div id="principles" className="scroll-mt-28">
                <Heading>{t(["How I work", "Ma façon de travailler"])}</Heading>
                <ul className="mt-8 grid gap-4 md:grid-cols-2">
                  {principles.map((principle, index) => (
                    <li
                      key={t(principle.title)}
                      className="rounded-card border border-ink-100 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                    >
                      <span className="grid size-9 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <p className="mt-4 text-lg font-semibold text-ink-950">
                        {t(principle.title)}
                      </p>
                      <p className="mt-2 text-ink-700">{t(principle.text)}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div id="work" className="scroll-mt-28">
                <Heading>{t(["Selected work", "Travaux choisis"])}</Heading>
                <ul className="mt-8 grid gap-5 md:grid-cols-2">
                  {projects.map((project) => {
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
                            <p className="text-sm text-white/85">{t(project.role)}</p>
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
                              {t(["Read the story", "Lire l’histoire"])} →
                            </span>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div id="education" className="scroll-mt-28">
                <Heading>{t(["Education and research", "Formation et recherche"])}</Heading>
                <div className="mt-8 grid gap-6 rounded-card bg-ink-50 p-6 sm:p-10 lg:grid-cols-2">
                  <div>
                    <p className="font-semibold text-ink-950">
                      {t(education.degree)} · {education.year}
                    </p>
                    <p className="mt-1 text-ink-600">{t(thesis.kind)}</p>
                  </div>
                  <div>
                    <p className="text-lg leading-snug font-medium text-ink-950">
                      {t(thesis.title)}
                    </p>
                    <div className="mt-5">
                      <Button href="/work/research-thesis" variant="secondary" arrow>
                        {t(["Read the thesis", "Lire le mémoire"])}
                      </Button>
                    </div>
                  </div>
                </div>

                {testimonial && (
                  <figure className="mt-8 rounded-card border border-ink-100 bg-white/80 p-6 sm:p-8">
                    <Quote aria-hidden className="size-8 text-brand-300" />
                    <blockquote className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-800">
                      {t(testimonial.quote)}
                    </blockquote>
                    <figcaption className="mt-5 text-sm">
                      <span className="font-semibold text-ink-950">{testimonial.author}</span>
                      <span className="text-ink-600"> · {t(testimonial.role)}</span>
                    </figcaption>
                  </figure>
                )}
              </div>

              <div id="languages" className="scroll-mt-28">
                <Heading>{t(["Languages", "Langues"])}</Heading>
                <div className="mt-8 flex flex-wrap items-center gap-6 rounded-card border border-ink-100 bg-white/80 p-6">
                  <span className="grid size-12 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <Languages aria-hidden className="size-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-semibold text-ink-950">English · Français</p>
                    <p className="mt-1 text-ink-700">
                      {t([
                        "I work in English and French, and this site is available in both.",
                        "Je travaille en anglais et en français, et ce site est disponible dans les deux langues.",
                      ])}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href="/about"
                      locale="en"
                      className="rounded-full bg-ink-100 px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:bg-brand-600 hover:text-white"
                    >
                      English
                    </Link>
                    <Link
                      href="/about"
                      locale="fr"
                      className="rounded-full bg-ink-100 px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:bg-brand-600 hover:text-white"
                    >
                      Français
                    </Link>
                  </div>
                </div>
              </div>

              <div id="faq" className="scroll-mt-28">
                <Heading>{t(["Questions people ask", "Questions fréquentes"])}</Heading>
                <div className="mt-8">
                  <FaqList items={aboutFaq} />
                </div>
              </div>

              <div id="contact" className="scroll-mt-28">
                <div className="rounded-card bg-ink-50 p-6 sm:p-10">
                  <p className="text-2xl font-medium tracking-tight text-ink-950">
                    {t(["Let’s work together.", "Travaillons ensemble."])}
                  </p>
                  <p className="mt-2 max-w-xl text-ink-600">
                    {t([
                      "Tell me what you want to build or fix, and I’ll reply with a clear scope.",
                      "Dites-moi ce que vous voulez construire ou corriger, et je répondrai avec un périmètre clair.",
                    ])}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href="/get-started" arrow>
                      {t(["Start a project", "Démarrer un projet"])}
                    </Button>
                    <Button href="/contact" variant="secondary">
                      {t(["Contact me", "Me contacter"])}
                    </Button>
                    <Button href="/pricing" variant="secondary">
                      {t(["See pricing", "Voir les tarifs"])}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
