import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ChevronLeft, ChevronRight, Expand, RotateCcw, Upload, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

const GALLERY_STORAGE_KEY = 'kiran_bedi_gallery_uploads_v1';

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetIdRef = useRef<string | null>(null);
  const objectUrlsRef = useRef<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(GALLERY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        if (parsed && typeof parsed === 'object') {
          const validEntries: Record<string, string> = {};
          for (const [key, val] of Object.entries(parsed)) {
            if (typeof val === 'string' && val.startsWith('data:image/')) {
              validEntries[key] = val;
            }
          }
          setCustomImages(validEntries);
        }
      }
    } catch {
      // Ignore storage access errors
    }

    return () => {
      Object.values(objectUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const persistDataUrls = (nextMap: Record<string, string>) => {
    const dataOnly: Record<string, string> = {};
    for (const [key, val] of Object.entries(nextMap)) {
      if (val.startsWith('data:image/')) {
        dataOnly[key] = val;
      }
    }
    try {
      window.localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(dataOnly));
    } catch {
      // Keep uploaded previews in memory if storage quota is full
    }
  };

  const triggerUpload = (itemId: string) => {
    uploadTargetIdRef.current = itemId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = uploadTargetIdRef.current;
    e.target.value = '';
    if (!file || !targetId) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    setUploadError(null);

    if (objectUrlsRef.current[targetId]) {
      URL.revokeObjectURL(objectUrlsRef.current[targetId]);
      delete objectUrlsRef.current[targetId];
    }

    if (file.size <= 1.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : null;
        if (result) {
          setCustomImages((prev) => {
            const next = { ...prev, [targetId]: result };
            persistDataUrls(next);
            return next;
          });
        }
      };
      reader.readAsDataURL(file);
    } else {
      const nextUrl = URL.createObjectURL(file);
      objectUrlsRef.current[targetId] = nextUrl;
      setCustomImages((prev) => {
        const next = { ...prev, [targetId]: nextUrl };
        persistDataUrls(next);
        return next;
      });
    }
  };

  const resetImage = (itemId: string) => {
    if (objectUrlsRef.current[itemId]) {
      URL.revokeObjectURL(objectUrlsRef.current[itemId]);
      delete objectUrlsRef.current[itemId];
    }
    setUploadError(null);
    setCustomImages((prev) => {
      const next = { ...prev };
      delete next[itemId];
      persistDataUrls(next);
      return next;
    });
  };

  const visibleItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const currentIndex = lightboxItem
    ? visibleItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = useCallback(() => {
    if (visibleItems.length === 0 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[prevIdx]);
  }, [currentIndex, visibleItems]);

  const showNext = useCallback(() => {
    if (visibleItems.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  }, [currentIndex, visibleItems]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxItem, showNext, showPrev]);

  const lightboxSrc = lightboxItem
    ? customImages[lightboxItem.id] ?? lightboxItem.imageUrl
    : '';
  const lightboxIsCustom = lightboxItem ? Boolean(customImages[lightboxItem.id]) : false;

  return (
    <section id="gallery" className="bg-white py-20 lg:py-28 border-t border-[#E6EAF0]">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload authorized photograph for gallery plate"
      />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-medium tracking-[0.14em] text-[#8A6A28]">
                04 · Visual Archive
              </div>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#0A1628]">
                Gallery & Career Moments
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#5B6675]">
              Default plates show clearly labeled illustrative images. Click{' '}
              <span className="font-semibold text-[#0A1628]">Upload Photo</span> beneath any plate
              to insert your authorized photographs of Dr. Kiran Bedi.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E2E6EC] pb-4"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    active
                      ? 'bg-[#0A1628] text-white'
                      : 'text-[#465160] hover:bg-[#ECEEF2] hover:text-[#0A1628]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {uploadError && (
            <p role="alert" className="mt-4 text-xs text-[#9B2C2C]">
              {uploadError}
            </p>
          )}

          {/* Editorial Bento Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
            {visibleItems.map((item) => {
              const activeSrc = customImages[item.id] ?? item.imageUrl;
              const isCustom = Boolean(customImages[item.id]);

              return (
                <figure
                  key={item.id}
                  className={`group flex flex-col ${
                    category === 'All' ? item.spanClass ?? 'md:col-span-6' : 'md:col-span-6'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Inspect ${item.title} in fullscreen viewer`}
                    className={`relative overflow-hidden rounded-sm bg-[#0A1628] w-full text-left border border-[#E2E6EC] focus-visible:outline-[#C5A059] ${
                      category === 'All' && item.id === 'gal-portrait'
                        ? 'aspect-[3/4] md:h-full'
                        : item.aspectClass
                    }`}
                  >
                    <ResilientImage
                      key={activeSrc}
                      src={activeSrc}
                      alt={
                        isCustom
                          ? `User-uploaded photograph for ${item.title}`
                          : item.alt
                      }
                      fallbackTitle={item.title}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        item.id === 'gal-portrait' ? 'object-top' : 'object-center'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D17]/80 via-[#060D17]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                      <div>
                        <div className="text-xs text-[#D8B772] font-medium">
                          {item.plate} · {item.category} ·{' '}
                          {isCustom ? 'Uploaded Photo' : 'Illustrative'}
                        </div>
                        <div className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-white">
                          {item.title}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#0A1628]/70 text-white border border-white/20 group-hover:border-[#C5A059] group-hover:text-[#D8B772] transition-colors"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  <figcaption className="mt-2.5 flex flex-col gap-2">
                    <p className="text-xs leading-relaxed text-[#5B6675]">
                      <span className="font-medium text-[#0A1628]">{item.plate}.</span>{' '}
                      {isCustom
                        ? 'Displayed from your uploaded image file.'
                        : item.caption}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => triggerUpload(item.id)}
                        className="inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border border-[#D5DCE6] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#0A1628] hover:border-[#C5A059] hover:text-[#8A6A28] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        {isCustom ? 'Replace Photo' : 'Upload Photo'}
                      </button>
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => resetImage(item.id)}
                          aria-label={`Reset ${item.title} to illustrative image`}
                          className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[#E2E6EC] px-2.5 py-1 text-xs text-[#5B6675] hover:border-[#0A1628] hover:text-[#0A1628] transition-colors whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          Reset
                        </button>
                      )}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D17]/95 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#0A1628] border border-white/15 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
              <div className="text-xs text-[#D8B772] truncate">
                {lightboxItem.plate} · {lightboxItem.category} ·{' '}
                {lightboxIsCustom ? 'Uploaded Photo' : 'Illustrative Image'}
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close fullscreen gallery viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-slate-200 hover:bg-white/10 hover:text-white transition-colors shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-[#060D17] max-h-[68vh] overflow-hidden">
              <ResilientImage
                key={lightboxSrc}
                src={lightboxSrc}
                alt={
                  lightboxIsCustom
                    ? `User-uploaded photograph for ${lightboxItem.title}`
                    : lightboxItem.alt
                }
                fallbackTitle={lightboxItem.title}
                className="max-h-[68vh] w-auto object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0A1628]/80 text-white border border-white/20 hover:border-[#C5A059] hover:text-[#D8B772] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0A1628]/80 text-white border border-white/20 hover:border-[#C5A059] hover:text-[#D8B772] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl font-semibold text-white"
                >
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {lightboxIsCustom
                    ? 'Displayed from your uploaded image file.'
                    : lightboxItem.caption}
                </p>
              </div>
              <div className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
