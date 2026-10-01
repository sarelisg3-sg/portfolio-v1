import type { ReactNode } from "react";
import { slugify } from "@/lib/slugify";
import { Figure } from "./Figure";
import { Screens } from "./Screens";
import { Metrics } from "./Metrics";
import { Callout } from "./Callout";
import { Quote } from "./Quote";
import { Video } from "./Video";
import { AppEmbed } from "./AppEmbed";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedH2 } from "@/components/motion/AnimatedH2";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

/** h2 with a stable id so the table of contents can link to it; the accent rule under it draws in on scroll. */
function H2({ children }: { children?: ReactNode }) {
  return <AnimatedH2 id={slugify(textOf(children))}>{children}</AnimatedH2>;
}

function H3({ children }: { children?: ReactNode }) {
  return (
    <Reveal y={10}>
      <h3>{children}</h3>
    </Reveal>
  );
}

/** Body text blocks fade in as the reader reaches them (one at a time, only once). */
function P({ children }: { children?: ReactNode }) {
  return (
    <Reveal y={10} duration={0.4}>
      <p>{children}</p>
    </Reveal>
  );
}
function UL({ children }: { children?: ReactNode }) {
  return (
    <Reveal y={10} duration={0.4}>
      <ul>{children}</ul>
    </Reveal>
  );
}
function OL({ children }: { children?: ReactNode }) {
  return (
    <Reveal y={10} duration={0.4}>
      <ol>{children}</ol>
    </Reveal>
  );
}
function Table({ children }: { children?: ReactNode }) {
  return (
    <Reveal y={12}>
      <table>{children}</table>
    </Reveal>
  );
}

export const mdxComponents = {
  h2: H2,
  h3: H3,
  p: P,
  ul: UL,
  ol: OL,
  table: Table,
  Figure,
  Screens,
  Metrics,
  Callout,
  Quote,
  Video,
  AppEmbed,
};
