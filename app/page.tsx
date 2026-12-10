"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Home() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function openSignup() {
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/comingsoon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: String(form.get("firstName") || "").trim(),
          lastName: String(form.get("lastName") || "").trim(),
          email: String(form.get("email") || "").trim(),
        }),
      });
      if (!response.ok) throw new Error("Signup failed");
      setSubmitted(true);
    } catch {
      setError("We couldn’t save your signup. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-black px-6">
      {/* Main row: tagline | logo | contact */}
      <div className="flex w-full max-w-6xl flex-row items-center justify-center gap-[clamp(43px,11vw,166px)]">
        <span
          className="flex-1 whitespace-nowrap text-right text-[clamp(10px,1.4vw,14px)] tracking-wide text-white/90"
        >
          building an archive of stories
        </span>

        <Image
          src="/archive-logo.webp"
          alt="Archive Media"
          width={400}
          height={200}
          priority
          className="w-[clamp(120px,30vw,440px)] shrink-0"
        />

        <div className="flex flex-1">
          <a
            href="/comingsoon"
            onClick={(event) => { event.preventDefault(); openSignup(); }}
            aria-haspopup="dialog"
            className="whitespace-nowrap text-[clamp(10px,1.4vw,14px)] tracking-wide text-white/90 underline underline-offset-4 hover:text-white"
          >
            be the first to listen
          </a>
        </div>
      </div>

      {/* Coming soon */}
      <p className="mt-[5vh] text-[clamp(8px,1.2vw,12px)] uppercase tracking-[0.2em] text-white/50">
        coming soon
      </p>

      {/* Contact and social icons */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 grid grid-cols-[max-content] justify-center justify-items-center gap-1">
        <a
          href="mailto:contact@archive.media"
          aria-label="Contact Archive by email"
          className="inline-flex min-h-6 items-center text-xs tracking-[0.16em] text-white/50 transition-colors hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/60"
        >
          CONTACT
        </a>
        <div className="flex w-0 min-w-full items-center justify-between">
          <a href="https://www.instagram.com/archive.media/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="#444" stroke="none" />
            </svg>
          </a>
          <a href="https://www.tiktok.com/@archive.media.pod" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#444">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.84 2.84 0 0 1 .84.13v-3.5a6.37 6.37 0 0 0-.84-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 10.86 4.43V13.1a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.81.07 4.84 4.84 0 0 1-.38-.02V6.69h2z" />
            </svg>
          </a>
          <a href="https://archive.media/comingsoon" aria-label="Spotify">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#444">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381C8.64 5.801 15.6 6.06 20.04 8.7c.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.379.42z" />
            </svg>
          </a>
          <a href="https://archive.media/comingsoon" aria-label="YouTube">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#444">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="signup-title"
        onClose={() => { document.body.style.overflow = ""; }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom) {
              event.currentTarget.close();
            }
          }
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto border border-white/20 bg-black p-8 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm sm:p-10"
      >
        <button
          type="button"
          aria-label="Close signup"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center text-2xl text-white/60 hover:text-white"
        >×</button>
        <Image src="/archive-logo.webp" alt="Archive Media" width={400} height={200} className="mx-auto mb-8 w-[120px]" />
        <h2 id="signup-title" className="mb-2 text-lg tracking-wide">
          {submitted ? "thank you" : "join the waitlist"}
        </h2>
        <p className="mb-6 text-sm text-white/60" role={submitted ? "status" : undefined}>
          {submitted ? "we’ll be in touch soon" : "be the first to know when we launch"}
        </p>
        {!submitted && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input autoFocus aria-label="First name" autoComplete="given-name" type="text" name="firstName" placeholder="first name" required className="min-w-0 border-b border-white/20 bg-transparent py-3 text-base text-white placeholder-white/40 outline-none focus:border-white/60" />
            <input aria-label="Last name" autoComplete="family-name" type="text" name="lastName" placeholder="last name" required className="min-w-0 border-b border-white/20 bg-transparent py-3 text-base text-white placeholder-white/40 outline-none focus:border-white/60" />
            <input aria-label="Email" autoComplete="email" type="email" name="email" placeholder="email" required className="min-w-0 border-b border-white/20 bg-transparent py-3 text-base text-white placeholder-white/40 outline-none focus:border-white/60" />
            {error && <p role="alert" className="text-sm text-white/80">{error}</p>}
            <button type="submit" disabled={submitting} className="mt-2 cursor-pointer border border-white/20 bg-transparent px-6 py-3 text-sm tracking-wide text-white transition hover:bg-white hover:text-black disabled:opacity-50">
              {submitting ? "submitting..." : "submit"}
            </button>
          </form>
        )}
      </dialog>
    </main>
  );
}
