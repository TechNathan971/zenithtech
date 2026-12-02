import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { ToolLogoImg } from "@/components/ui/ToolLogoImg";
import type { ArchNode, Faq, Metric, Phase } from "@/data/projectDepth";
import { useI18n } from "@/hooks/useI18n";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function useReveal() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  return { ref, show: seen || reduced };
}

export function Timeline({ phases }: { phases: Phase[] }) {
  const { t } = useI18n();
  const { ref, show } = useReveal();

  return (
    <div ref={ref}>
      <ol className="relative ml-4 space-y-8 border-l-2 border-ink-100 pl-8">
        {phases.map((phase, index) => (
          <li
            key={t(phase.title)}
            className={clsx(
              "relative transition-all duration-700",
              show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            style={{ transitionDelay: `${index * 160}ms` }}
          >
            <span className="absolute top-0 -left-[3.1rem] grid size-9 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white ring-4 ring-white">
              {index + 1}
            </span>
            <p className="text-lg font-semibold text-ink-950">{t(phase.title)}</p>
            <p className="mt-1 max-w-xl text-ink-700">{t(phase.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ArchitectureFlow({ nodes }: { nodes: ArchNode[] }) {
  const { t } = useI18n();
  const { ref, show } = useReveal();

  return (
    <div ref={ref}>
      <ol className="flex flex-wrap items-center gap-2" aria-hidden>
        {nodes.map((node, index) => (
          <li key={t(node.title)} className="flex items-center gap-2">
            <span
              className={clsx(
                "rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 transition-all duration-500",
                show ? "scale-100 opacity-100" : "scale-90 opacity-0",
              )}
              style={{ transitionDelay: `${index * 140}ms` }}
            >
              {t(node.title)}
            </span>
            {index < nodes.length - 1 && <span className="text-brand-400">→</span>}
          </li>
        ))}
      </ol>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {nodes.map((node, index) => (
          <li
            key={t(node.title)}
            className={clsx(
              "rounded-card border border-ink-100 bg-white/80 p-5 transition-all duration-700",
              show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            style={{ transitionDelay: `${index * 140}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="grid size-8 place-items-center rounded-full bg-ink-100 text-sm font-semibold text-ink-700">
                {index + 1}
              </span>
              {node.tool && <ToolLogoImg slug={node.tool} className="size-6 object-contain" />}
            </div>
            <p className="mt-4 font-semibold text-ink-950">{t(node.title)}</p>
            <p className="mt-1 text-sm text-ink-600">{t(node.text)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MetricBars({ metrics }: { metrics: Metric[] }) {
  const { t } = useI18n();
  const { ref, show } = useReveal();

  const width = (metric: Metric, value: number) => {
    if (metric.before === undefined) return Math.min(100, Math.max(3, value));
    const max = Math.max(metric.before, metric.after);
    return Math.max(3, Math.round((value / max) * 100));
  };

  return (
    <div ref={ref} className="space-y-8">
      {metrics.map((metric) => (
        <div key={t(metric.label)}>
          <p className="font-semibold text-ink-950">{t(metric.label)}</p>
          <div className="mt-3 space-y-2.5">
            {metric.before !== undefined && metric.beforeLabel && (
              <div className="flex items-center gap-4">
                <span className="w-28 shrink-0 text-xs text-ink-500">{t(["Before", "Avant"])}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink-100">
                  <div
                    className="h-full rounded-full bg-ink-400 transition-all duration-1000 ease-out"
                    style={{ width: show ? `${width(metric, metric.before)}%` : "0%" }}
                  />
                </div>
                <span className="w-36 shrink-0 text-right text-sm text-ink-600">
                  {t(metric.beforeLabel)}
                </span>
              </div>
            )}
            <div className="flex items-center gap-4">
              <span className="w-28 shrink-0 text-xs font-semibold text-brand-700">
                {t(["After", "Après"])}
              </span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink-100">
                <div
                  className="h-full rounded-full bg-brand-600 transition-all delay-300 duration-1000 ease-out"
                  style={{ width: show ? `${width(metric, metric.after)}%` : "0%" }}
                />
              </div>
              <span className="w-36 shrink-0 text-right text-sm font-semibold text-ink-950">
                {t(metric.afterLabel)}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  const { t } = useI18n();

  return (
    <div className="divide-y divide-ink-100 rounded-card border border-ink-100 bg-white/80">
      {items.map((item) => (
        <details key={t(item.q)} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-950">
            {t(item.q)}
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 max-w-2xl text-ink-700">{t(item.a)}</p>
        </details>
      ))}
    </div>
  );
}
