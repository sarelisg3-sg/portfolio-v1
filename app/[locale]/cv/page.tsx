import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { routing } from "@/lib/i18n/routing";
import { Reveal } from "@/components/motion/Reveal";

const LANG_NAMES: Record<string, string> = { es: "Español", en: "English", fr: "Français" };

function cvPath(locale: string) {
  return `/cv/CV_Sareli_Santiago_${locale.toUpperCase()}.pdf`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("cv_title") };
}

/** CV in the visitor's current language: inline preview + download, with the other languages one click away. */
export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cv" });
  const file = cvPath(locale);
  const fileName = file.split("/").pop();
  const others = routing.locales.filter((l) => l !== locale);

  const BTN = "inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg active:scale-[0.97] transition-[background-color,transform]";

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <Reveal duration={0.7} y={16}>
        <h1 className="text-3xl font-bold text-[var(--foreground)] mb-2">{t("title")}</h1>
        <p className="text-[var(--muted)] mb-8 leading-relaxed">{t("subtitle")}</p>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <a
            href={file}
            download={fileName}
            className={`${BTN} bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)]`}
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 3v10M6 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 15v2h12v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t("download")}
          </a>
          <a
            href={file}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN} border border-[var(--border)] font-medium text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-white/5`}
          >
            {t("open")} ↗
          </a>
        </div>

        <p className="text-sm text-[var(--muted)] mb-8">
          {t("other_languages")}{" "}
          {others.map((l, i) => (
            <span key={l}>
              <Link href={`/${l}/cv`} className="text-[var(--accent)] hover:underline">
                {LANG_NAMES[l]}
              </Link>
              {i < others.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </Reveal>

      <Reveal delay={0.15} duration={0.7} y={20} scale={0.99}>
        <div className="rounded-xl border border-[var(--border)] overflow-hidden bg-gray-50 dark:bg-white/5">
          {/* Browsers that can render PDFs show it inline; the rest see the fallback text. */}
          <object data={`${file}#toolbar=0&navpanes=0`} type="application/pdf" className="block w-full h-[80vh] min-h-[600px]" aria-label={t("frame_title")}>
            <p className="p-6 text-sm text-[var(--muted)] leading-relaxed">{t("fallback")}</p>
          </object>
        </div>
        <p className="mt-3 text-xs text-[var(--muted)]">{t("updated")}</p>
      </Reveal>
    </section>
  );
}
