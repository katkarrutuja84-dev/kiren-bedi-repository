import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Info, PhoneCall, Send } from 'lucide-react';
import { CONTACT_DETAILS, SOCIAL_LINKS } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  category: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  subject: '',
  category: 'General Feedback',
  message: '',
};

const INQUIRY_CATEGORIES = [
  'General Feedback',
  'Educational Inquiry',
  'Archive Correction Suggestion',
  'Tribute Note',
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      next.subject = 'Please provide a brief subject line.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please include a message of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="text-xs font-medium tracking-[0.14em] text-[#8A6A28]">
              06 · References & Feedback
            </div>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#0A1628]">
              Official Public Links & Contact
            </h2>
            <p className="text-[15px] leading-relaxed text-[#465160]">
              Explore Dr. Kiran Bedi’s official website and founded non-profit organizations below,
              or share feedback about this independent tribute page.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Verified Public References Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white border border-[#E2E6EC] rounded-sm p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0A1628]">
                  <Info className="h-4 w-4 text-[#8A6A28] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_DETAILS.noticeTitle}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#465160]">
                  {CONTACT_DETAILS.noticeBody}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#0A1628] mb-3">
                  Official Public Websites & Foundations
                </div>
                <ul className="divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 py-4 text-sm hover:text-[#8A6A28] transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-[#0A1628] group-hover:text-[#8A6A28] transition-colors">
                            {link.label}
                          </div>
                          <div className="text-xs text-[#5B6675] truncate">{link.handle}</div>
                        </div>
                        <ExternalLink
                          className="h-4 w-4 text-[#8A6A28] shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E2E6EC] rounded-sm p-5 flex items-start gap-3.5">
                <PhoneCall className="h-4 w-4 text-[#8A6A28] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#465160]">
                  {CONTACT_DETAILS.disclaimer}
                </p>
              </div>
            </div>

            {/* Interactive Feedback Form Column */}
            <div className="lg:col-span-7 bg-white border border-[#E2E6EC] rounded-sm p-6 sm:p-9">
              {submitted ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="h-6 w-6 text-[#1B6B3A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0A1628]">
                        Feedback Recorded Locally
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#465160]">
                        Thank you, {submitted.fullName}. This tribute page is a client-side
                        demonstration and does not forward messages to Dr. Kiran Bedi or any
                        official office.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#EBEEF3] border-y border-[#EBEEF3] text-sm">
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-xs font-semibold text-[#5B6675]">Category</dt>
                      <dd className="sm:col-span-2 text-[#0A1628]">{submitted.category}</dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-xs font-semibold text-[#5B6675]">Subject</dt>
                      <dd className="sm:col-span-2 text-[#0A1628]">{submitted.subject}</dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-xs font-semibold text-[#5B6675]">Message</dt>
                      <dd className="sm:col-span-2 text-[#465160] whitespace-pre-line">
                        {submitted.message}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#DDE2EA] px-6 py-2.5 text-sm font-medium text-[#0A1628] hover:border-[#C5A059] transition-colors whitespace-nowrap"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-4 border-b border-[#EBEEF3]">
                    <h3 className="font-serif text-2xl font-semibold text-[#0A1628]">
                      Leave a Tribute Note or Feedback
                    </h3>
                    <p className="mt-1 text-xs text-[#5B6675]">
                      Demonstration form validated locally in your browser.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0A1628]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-name' : undefined}
                        placeholder="Your full name"
                        className={`w-full rounded-sm border bg-[#FAF9F6] px-4 py-3 text-sm text-[#0A1628] placeholder:text-[#8A94A3] transition-colors focus:bg-white focus:border-[#0A1628] focus:outline-none ${
                          errors.fullName ? 'border-[#9B2C2C]' : 'border-[#D5DCE6]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="error-name" className="text-xs text-[#9B2C2C]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0A1628]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="name@example.com"
                        className={`w-full rounded-sm border bg-[#FAF9F6] px-4 py-3 text-sm text-[#0A1628] placeholder:text-[#8A94A3] transition-colors focus:bg-white focus:border-[#0A1628] focus:outline-none ${
                          errors.email ? 'border-[#9B2C2C]' : 'border-[#D5DCE6]'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="text-xs text-[#9B2C2C]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-category"
                        className="block text-xs font-semibold text-[#0A1628]"
                      >
                        Note Category
                      </label>
                      <select
                        id="contact-category"
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, category: e.target.value }))
                        }
                        className="w-full rounded-sm border border-[#D5DCE6] bg-[#FAF9F6] px-4 py-3 text-sm text-[#0A1628] transition-colors focus:bg-white focus:border-[#0A1628] focus:outline-none"
                      >
                        {INQUIRY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#0A1628]"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, subject: e.target.value }));
                          if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                        }}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'error-subject' : undefined}
                        placeholder="Brief subject line"
                        className={`w-full rounded-sm border bg-[#FAF9F6] px-4 py-3 text-sm text-[#0A1628] placeholder:text-[#8A94A3] transition-colors focus:bg-white focus:border-[#0A1628] focus:outline-none ${
                          errors.subject ? 'border-[#9B2C2C]' : 'border-[#D5DCE6]'
                        }`}
                      />
                      {errors.subject && (
                        <p id="error-subject" className="text-xs text-[#9B2C2C]">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0A1628]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Write your note clearly..."
                      className={`w-full resize-y rounded-sm border bg-[#FAF9F6] px-4 py-3 text-sm text-[#0A1628] placeholder:text-[#8A94A3] transition-colors focus:bg-white focus:border-[#0A1628] focus:outline-none ${
                        errors.message ? 'border-[#9B2C2C]' : 'border-[#D5DCE6]'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="text-xs text-[#9B2C2C]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <p className="text-xs text-[#5B6675]">
                      For official correspondence, use the verified websites listed on the left.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#0A1628] px-7 py-3 text-sm font-semibold text-white hover:bg-[#C5A059] hover:text-[#060D17] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Note
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
