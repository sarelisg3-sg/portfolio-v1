import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Project } from "@/types/project";
import { CountUp } from "@/components/motion/CountUp";

const STATUS_CLASSES = {
  done: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800",
  "in-progress": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800",
  concept: "bg-gray-50 text-gray-600 border-gray-200 dark:bg-white/5 dark:text-gray-400 dark:border-gray-700",
};

const TYPE_KEY_MAP: Record<string, string> = {
  redesign: "redesign",
  frontend: "frontend",
  "ux-deep-dive": "ux_deep_dive",
  "ux-research": "ux_research",
  external: "external",
  "design-system": "design_system",
};

export function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: string;
}) {
  const t = useTranslations("projects");
  const { frontmatter, slug } = project;

  const externalLink = frontmatter.externalUrl ?? frontmatter.liveUrl ?? null;
  const isExternal = !!frontmatter.externalUrl;
  const typeKey = TYPE_KEY_MAP[frontmatter.type] ?? frontmatter.type;
  const detailHref = `/${locale}/projects/${slug}`;

  return (
    <article className="group relative flex flex-col h-full rounded-2xl border border-[var(--border)] overflow-hidden bg-white dark:bg-white/[0.02] transition-[box-shadow,transform] duration-300 hover:shadow-lg hover:-translate-y-0.5 dark:hover:shadow-black/40">
      {/* Cover */}
      <div className="relative aspect-[16/9] bg-gray-100 dark:bg-white/5 overflow-hidden">
        {frontmatter.coverImage ? (
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.coverAlt ?? frontmatter.title}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[var(--muted)] text-sm">{frontmatter.title}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4 pointer-events-none">
        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-[var(--accent)]">
            {t(`type.${typeKey}`)}
          </span>
          {frontmatter.status !== "done" && (
            <>
              <span className="text-xs text-[var(--muted)]">·</span>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                  STATUS_CLASSES[frontmatter.status]
                }`}
              >
                {t(`status.${frontmatter.status.replace("-", "_")}`)}
              </span>
            </>
          )}
        </div>

        {/* Title + tagline */}
        <div>
          <h3 className="font-semibold text-lg leading-snug text-[var(--foreground)]">
            {frontmatter.title}
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)] line-clamp-2">
            {frontmatter.tagline}
          </p>
        </div>

        {/* Headline metrics */}
        {frontmatter.highlights && frontmatter.highlights.length > 0 && (
          <dl className="grid grid-cols-3 gap-3">
            {frontmatter.highlights.slice(0, 3).map((h) => (
              <div key={h.label}>
                <dd className="text-lg font-bold tracking-tight text-[var(--foreground)] leading-tight">
                  <CountUp value={h.value} />
                </dd>
                <dt className="text-[11px] text-[var(--muted)] leading-snug line-clamp-2">
                  {h.label}
                </dt>
              </div>
            ))}
          </dl>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {frontmatter.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-50 dark:bg-white/5 border border-[var(--border)] text-[var(--muted)] px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links — the project page (full process) always comes first; live demos after. */}
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 pointer-events-auto">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            {t("view_project")}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>

          {externalLink && (
            <a
              href={externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {isExternal ? t("view_site") : (frontmatter.liveLabel ?? t("view_live"))} ↗
            </a>
          )}

          {frontmatter.legacyRepoUrl && (
            <a
              href={frontmatter.legacyRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {t("view_legacy")} ↗
            </a>
          )}

          {frontmatter.repoUrl && (
            <a
              href={frontmatter.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {t("view_repo")} ↗
            </a>
          )}
        </div>
      </div>

      {/* Stretched link — click anywhere on the card opens the project page */}
      <Link
        href={detailHref}
        className="absolute inset-0 z-0"
        aria-label={frontmatter.title}
      />
    </article>
  );
}
