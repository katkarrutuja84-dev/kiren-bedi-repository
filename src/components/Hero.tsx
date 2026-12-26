import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ArrowDownRight, Mail, RotateCcw, Upload } from 'lucide-react';
import {
  INSTITUTIONAL_STATS,
  OFFICER_IDENTITY,
  OFFICER_IMAGES,
} from '../data/portfolio';
import { AnimatedCounter } from './AnimatedCounter';
import { ChakraMotif, TricolorDivider } from './ChakraMotif';
import { ResilientImage } from './ResilientImage';

const DEFAULT_HERO_PORTRAIT =
  '/src/assets/images/hero_woman_ips_illustrative_1798270518364.jpg';
const STORAGE_KEY = 'hero_uploaded_portrait';

export function Hero() {
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && saved.startsWith('data:image/')) {
        setCustomPhoto(saved);
      }
    } catch {
      // Ignore storage access errors in restricted sandboxes
    }
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      e.target.value = '';
      return;
    }

    setUploadError(null);

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    if (file.size <= 2 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : null;
        if (result) {
          setCustomPhoto(result);
          try {
            window.localStorage.setItem(STORAGE_KEY, result);
          } catch {
            // Keep preview in memory if storage quota is full
          }
        }
      };
      reader.readAsDataURL(file);
    } else {
      const nextUrl = URL.createObjectURL(file);
      objectUrlRef.current = nextUrl;
      setCustomPhoto(nextUrl);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }

    e.target.value = '';
  };

  const handleResetPhoto = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setCustomPhoto(null);
    setUploadError(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const activePortrait = customPhoto ?? DEFAULT_HERO_PORTRAIT;
  const activeAlt = customPhoto
    ? 'User-uploaded portrait displayed in the hero section'
    : 'Illustrative portrait of a senior woman Indian Police Service officer in khaki uniform against a midnight navy backdrop with subtle tricolor ambient lighting — not an authentic photograph of Kiran Bedi';

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A1628] text-white pt-16"
    >
      {/* Subtle architectural tricolor backdrop layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={OFFICER_IMAGES.civicFlag}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.14] mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#060D17]/95 via-[#0A1628]/88 to-[#0A1628]/95" />
        {/* Restrained tricolor ambient wash echoing saffron, white, and India green */}
        <div className="absolute -top-24 -left-20 h-96 w-[36rem] rounded-full bg-[#D97724]/12 blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 h-80 w-80 rounded-full bg-white/[0.04] blur-[110px]" />
        <div className="absolute -bottom-24 right-0 h-96 w-[36rem] rounded-full bg-[#1B6B3A]/14 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center reveal-up">
            <div className="flex items-center gap-4 mb-6">
              <ChakraMotif className="w-9 h-9 text-[#C5A059] shrink-0" />
              <div className="text-sm font-medium tracking-wide text-[#D8B772]">
                {OFFICER_IDENTITY.designation}
              </div>
            </div>

            <h1 className="font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-white">
              {OFFICER_IDENTITY.name}
            </h1>

            <div className="mt-6 flex flex-col gap-5">
              <TricolorDivider className="w-24 h-[2px]" />
              <p className="text-base sm:text-lg font-medium tracking-[0.06em] text-[#D8B772]">
                {OFFICER_IDENTITY.tagline}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-slate-200/90">
                {OFFICER_IDENTITY.heroLead}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#journey"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-7 py-3 text-sm font-semibold text-[#060D17] hover:bg-[#D8B772] transition-colors whitespace-nowrap shrink-0"
              >
                Explore My Journey
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/5 px-7 py-3 text-sm font-medium text-white hover:border-[#C5A059] hover:text-[#D8B772] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-slate-400 max-w-lg">
              {OFFICER_IDENTITY.templateDisclosure}
            </p>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <figure className="relative mx-auto w-full max-w-[420px] lg:max-w-none lg:h-full flex flex-col">
              <div className="relative overflow-hidden rounded-sm border border-[#C5A059]/30 bg-[#060D17] aspect-[3/4] w-full shadow-2xl shadow-black/40">
                <ResilientImage
                  key={activePortrait}
                  src={activePortrait}
                  alt={activeAlt}
                  fallbackTitle="Officer Portrait"
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060D17]/80 via-[#060D17]/30 to-transparent"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span>
                  {customPhoto
                    ? 'Uploaded portrait'
                    : 'Illustrative portrait · Not an authentic photo'}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                    aria-label="Upload authorized portrait photograph"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-slate-100 hover:border-[#C5A059] hover:text-[#D8B772] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {customPhoto ? 'Replace Photo' : 'Upload Photo'}
                  </button>
                  {customPhoto && (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      aria-label="Reset to illustrative portrait"
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-white/15 px-2.5 py-1 text-xs text-slate-300 hover:border-white/40 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </figcaption>
              {uploadError && (
                <p role="alert" className="mt-2 text-xs text-amber-300">
                  {uploadError}
                </p>
              )}
            </figure>
          </div>
        </div>
      </div>

      {/* Full-width Factual Institutional Strip below the split */}
      <div className="relative border-t border-white/10 bg-[#060D17]/75 backdrop-blur-sm">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {INSTITUTIONAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 border-t border-[#C5A059]/30 pt-4 lg:border-t-0 lg:pt-0 lg:border-l lg:first:border-l-0 lg:border-white/10 lg:pl-8 lg:first:pl-0"
              >
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#D8B772] tracking-tight tabular-nums">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-medium text-white">
                  {stat.label}
                </div>
                <div className="text-xs leading-relaxed text-slate-400">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
