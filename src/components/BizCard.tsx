"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PROFILE } from "@/data/profile";

/* Official-style brand icons, drawn as small app tiles */
const PhoneApp = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#34C759" d="M6.6 2.6c.7-.2 1.5.1 1.9.8l1.8 3.3c.4.7.2 1.6-.4 2.1L8.4 10c1 2.2 2.9 4.2 5.4 5.4l1.2-1.5c.5-.6 1.4-.8 2.1-.4l3.3 1.8c.7.4 1 1.2.8 1.9l-.6 2.3c-.3 1-1.2 1.7-2.3 1.6C10 20.4 3.6 14 3 5.7c-.1-1.1.6-2 1.6-2.3z" />
  </svg>
);

const GmailApp = () => (
  <svg viewBox="0 0 52 42" aria-hidden="true">
    <path fill="#4285f4" d="M3.6 42h8.4V21.6L0 12.6v25.8C0 40.4 1.6 42 3.6 42z" />
    <path fill="#34a853" d="M40 42h8.4c2 0 3.6-1.6 3.6-3.6V12.6l-12 9z" />
    <path fill="#fbbc04" d="M40 6v15.6l12-9V7.8c0-4.5-5.1-7-8.7-4.3z" />
    <path fill="#ea4335" d="M12 21.6V6l14 10.5L40 6v15.6L26 32.1z" />
    <path fill="#c5221f" d="M0 7.8v4.8l12 9V6L8.7 3.5C5.1.8 0 3.3 0 7.8z" />
  </svg>
);

const LinkedInApp = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path fill="#fff" d="M5.3 9.3h2.9V19H5.3zM6.8 4.6a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM10.1 9.3h2.8v1.3c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.6 2 3.6 4.6V19h-2.9v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-2.9z" />
  </svg>
);

const WebApp = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.2" />
    <path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.9 5.7 3.9 9.2s-1.3 6.6-3.9 9.2c-2.6-2.6-3.9-5.7-3.9-9.2S9.4 5.4 12 2.8z" />
  </svg>
);

const AddUser = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="8" r="4" />
    <path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7M19 8v6M16 11h6" />
  </svg>
);

export const CARD_TITLE = "Full Stack Engineer";

export default function BizCard() {
  const card = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    card.current.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    card.current.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    card.current.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const leave = () => {
    card.current?.style.setProperty("--rx", "0deg");
    card.current?.style.setProperty("--ry", "0deg");
  };

  const stage = useRef<HTMLDivElement>(null);

  // Fit the whole card into the first screen on any device, leaving breathing room around it
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => {
      el.style.setProperty("--fit", "1");
      const h = el.offsetHeight;
      const w = el.offsetWidth;
      const room = window.innerHeight * 0.88 - 34;
      const roomW = window.innerWidth * 0.9;
      const k = Math.min(1, room / h, roomW / w);
      el.style.setProperty("--fit", String(Math.max(0.6, k).toFixed(3)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const [user, domain] = PROFILE.email.split("@");

  return (
    <div className="bc-stage" ref={stage} onPointerMove={move} onPointerLeave={leave}>
      <div className="bc" ref={card}>
        <div className="bc-shine" aria-hidden="true" />

        <div className="bc-id">
          <div className="bc-photo">
            <Image src="/images/osama-face.webp" alt="Osama Sharaf" width={320} height={320} priority sizes="160px" />
          </div>
          <p className="bc-hi">Hey there, I’m</p>
          <h1 className="bc-name">
            Osama Sharaf<i>.</i>
          </h1>
          <p className="bc-role m">{CARD_TITLE}</p>
        </div>

        <ul className="bc-rows">
          <li>
            <a href={`tel:${PROFILE.phoneRaw}`}>
              <span className="bc-ic">
                <PhoneApp />
              </span>
              <span>
                <small className="m">Mobile</small>
                <b dir="ltr">{PROFILE.phone}</b>
              </span>
            </a>
          </li>
          <li>
            <a href={`mailto:${PROFILE.email}`}>
              <span className="bc-ic">
                <GmailApp />
              </span>
              <span>
                <small className="m">Email</small>
                <b className="bc-mail">
                  {user}
                  <wbr />@{domain}
                </b>
              </span>
            </a>
          </li>
          <li>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="bc-ic">
                <LinkedInApp />
              </span>
              <span>
                <small className="m">LinkedIn</small>
                <b>in/osama-sharaf-dev</b>
              </span>
            </a>
          </li>
          <li>
            <a href="https://osamasharaf.dev">
              <span className="bc-ic">
                <WebApp />
              </span>
              <span>
                <small className="m">Website</small>
                <b>osamasharaf.dev</b>
              </span>
            </a>
          </li>
        </ul>

        <a className="bc-add" href="/osama-sharaf.vcf" download="Osama Sharaf.vcf">
          <AddUser /> Add to contact
        </a>

      </div>
    </div>
  );
}
