"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Out } from "./Icons";

export type ShowcaseItem = { slug: string; name: string; cat: string; cover: string; live: string; line: string };

const pad = (n: number) => String(n).padStart(2, "0");

// One repeat of the symbols that flow inside the wave; CODE_W is its width in px (10px mono, 0.6em a glyph)
const CODE = "</>" + " ".repeat(16) + "{ }" + " ".repeat(16) + "=>" + " ".repeat(16);
const CODE_W = CODE.length * 6;

/*
  Projects showcase.
  Staggered, frameless project cards (two columns on phones, three on larger screens),
  linked by a soft wave line that draws itself in.
  Built on CSS transitions and native scroll-snap, so it stays light and smooth.
*/
export default function ProjectShowcase({ items, categories, initial, mobLimit, scene = false }: { items: ShowcaseItem[]; categories: readonly string[]; initial?: string; mobLimit?: number; scene?: boolean }) {
  const first = initial && items.some((i) => i.slug === initial) ? initial : items[0]?.slug;
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<string>(first);
  const [seen, setSeen] = useState<Set<string>>(() => new Set(first ? [first] : []));

  const visible = useMemo(() => items.filter((it) => filter === "All" || it.cat === filter), [items, filter]);
  const cur = visible.find((v) => v.slug === active) ?? visible[0];

  const activate = (slug: string) => {
    setActive(slug);
    setSeen((s) => (s.has(slug) ? s : new Set(s).add(slug)));
  };

  // Keep the preview on a project that is still visible after filtering, and reset the phone cards.
  useEffect(() => {
    if (visible.length && !visible.some((v) => v.slug === active)) activate(visible[0].slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  // A soft wave tube that links the staggered cards, with code symbols flowing inside it
  const grid = useRef<HTMLUListElement>(null);
  const waveSvg = useRef<SVGSVGElement>(null);
  const waveId = useId().replace(/:/g, "");
  const [wave, setWave] = useState<{ d: string; w: number; h: number } | null>(null);
  const shown = mobLimit ? visible.slice(0, mobLimit) : visible; // mobLimit kept for callers that want a short list
  useEffect(() => {
    const ul = grid.current;
    if (!ul) return;
    const draw = () => {
      const box = ul.getBoundingClientRect();
      if (!box.width) return setWave(null);
      const rects = Array.from(ul.querySelectorAll<HTMLElement>(".pg-img"))
        .filter((el) => el.offsetWidth > 0)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top };
        });
      if (rects.length < 2) return setWave(null);
      const lefts = Array.from(new Set(rects.map((r) => Math.round(r.l)))).sort((a, b) => a - b);
      if (lefts.length === 2) {
        // Phones: one soft wave running down the gutter between the two columns
        const a = rects.find((r) => Math.round(r.l) === lefts[0])!;
        const b = rects.find((r) => Math.round(r.l) === lefts[1])!;
        const cx = (a.r + b.l) / 2;
        const top = Math.min(...rects.map((r) => r.t)) + 10;
        const bot = Math.max(...rects.map((r) => r.b)) - 10;
        const step = 110;
        const amp = Math.max(2, Math.min(6, (b.l - a.r) / 2 - 11));
        let gd = `M${cx.toFixed(1)} ${top.toFixed(1)}`;
        for (let y = top, i = 0; y < bot; y += step, i++) {
          const y1 = Math.min(bot, y + step);
          const sx = cx + (i % 2 ? -amp : amp);
          gd += ` C${sx.toFixed(1)} ${(y + (y1 - y) * 0.35).toFixed(1)} ${sx.toFixed(1)} ${(y + (y1 - y) * 0.65).toFixed(1)} ${cx.toFixed(1)} ${y1.toFixed(1)}`;
        }
        return setWave({ d: gd, w: box.width, h: box.height });
      }
      // Each link leaves one card from the side facing the next card and arrives on the facing side,
      // so the wave runs through the gaps between cards instead of hiding behind them.
      let d = "";
      for (let i = 1; i < rects.length; i++) {
        const p = rects[i - 1];
        const n = rects[i];
        const goRight = n.l >= p.r - 1;
        // Only link neighbours in the same row, so the wave never runs behind project names
        if (!goRight) continue;
        const x0 = goRight ? p.r + 6 : p.l + (p.r - p.l) / 2;
        const y0 = goRight ? p.t + (p.b - p.t) * 0.5 : p.b + 6;
        const x1 = goRight ? n.l - 6 : n.l + (n.r - n.l) / 2;
        const y1 = goRight ? n.t + (n.b - n.t) * 0.5 : n.t - 6;
        const dx = (x1 - x0) * 0.5;
        d += goRight
          ? ` M${x0.toFixed(1)} ${y0.toFixed(1)} C${(x0 + dx).toFixed(1)} ${y0.toFixed(1)} ${(x1 - dx).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
          : ` M${x0.toFixed(1)} ${y0.toFixed(1)} C${x0.toFixed(1)} ${(y0 + (y1 - y0) * 0.6).toFixed(1)} ${x1.toFixed(1)} ${(y1 - (y1 - y0) * 0.6).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }
      d = d.trim();
      setWave({ d, w: box.width, h: box.height });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [shown.length, filter]);

  useEffect(() => {
    const svg = waveSvg.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.pauseAnimations();
      return;
    }
    svg.pauseAnimations();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    io.observe(svg);
    const vis = () => (document.hidden ? svg.pauseAnimations() : null);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, [wave]);

  if (!cur) return null;

  return (
    <div className="sc">
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((c) => (
          <button key={c} type="button" className="filter" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      {/* All screens: staggered cards linked by a soft wave */}
      <ul className={`pg${scene ? " pg-scene" : ""}`} aria-label="Projects" ref={grid}>
        {wave ? (
          <svg ref={waveSvg} key={wave.d.length + filter} className="pg-wave" width={wave.w} height={wave.h} viewBox={`0 0 ${wave.w} ${wave.h}`} aria-hidden="true">
            <path className="pg-rail" d={wave.d} pathLength={1} />
            <path id={waveId} className="pg-tube" d={wave.d} />
            <text className="pg-code" xmlSpace="preserve">
              <textPath href={`#${waveId}`} startOffset="0">
                {CODE.repeat(16)}
                <animate attributeName="startOffset" from={-CODE_W} to="0" dur="7s" repeatCount="indefinite" />
              </textPath>
            </text>
          </svg>
        ) : null}
        {shown.map((p, i) => (
          <li key={p.slug} className="pg-item" style={{ ["--i" as string]: i }}>
            <Link href={`/project/${p.slug}`} className="pg-link">
              <span className="pg-img">
                <Image src={p.cover} alt={`${p.name} website`} width={1600} height={1000} sizes="(max-width: 759px) 46vw, 30vw" loading={i < 4 ? "eager" : "lazy"} />
              </span>
              <span className="pg-cat m">{p.cat}</span>
              <span className="pg-name">{p.name}</span>
              <span className="pg-line">{p.line}</span>
            </Link>
            {p.live ? (
              <a className="pg-live" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} live site`}>
                <Out size={14} />
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
