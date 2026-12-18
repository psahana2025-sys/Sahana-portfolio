import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ContactFormErrors,
  ContactFormValues,
  buildMailtoHref,
  isConfiguredExternalUrl,
  isValidEmailAddress,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ContactAndFooterSectionProps {
  name: string;
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  onRequestLinkEdit: (target: {
    kind: 'contact-email' | 'contact-linkedin' | 'contact-github';
    label: string;
    currentUrl: string;
  }) => void;
  onOpenCustomizer: () => void;
}

export function ContactAndFooterSection({
  name,
  contact,
  onRequestLinkEdit,
  onOpenCustomizer,
}: ContactAndFooterSectionProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<ContactFormValues | null>(
    null,
  );

  const hasEmail = isValidEmailAddress(contact.email);
  const hasLinkedin = isConfiguredExternalUrl(contact.linkedinUrl);
  const hasGithub = isConfiguredExternalUrl(contact.githubUrl);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedMessage({ ...formValues });
    setFormValues({ name: '', email: '', subject: '', message: '' });
  };

  const mailtoHref = submittedMessage
    ? buildMailtoHref(contact.email, submittedMessage)
    : null;

  return (
    <>
      <section
        id="contact"
        className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Closing Invitation & Direct Links */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
                Contact
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
                Open to AI Internships & Technical Collaborations
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                I welcome internship opportunities, applied AI engineering discussions, hackathon collaborations, and feedback on my projects. Feel free to reach out through the form or connect directly below.
              </p>

              <div className="mt-8 space-y-3">
                {/* Email Placeholder / Link */}
                {hasEmail ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111A2E] px-4 py-3.5 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-5 w-5 shrink-0 text-[#E2B866]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Email</p>
                        <p className="text-sm font-medium text-slate-100 truncate">
                          {contact.email}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onRequestLinkEdit({
                        kind: 'contact-email',
                        label: 'Email Address',
                        currentUrl: contact.email,
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#111A2E] px-4 py-3.5 text-left transition-colors hover:border-[#E2B866]/50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 shrink-0 text-[#E2B866]" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">Email Address</p>
                        <p className="text-sm font-medium text-slate-200">
                          Email placeholder — click to add your address
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#E2B866] shrink-0">
                      Set Email
                    </span>
                  </button>
                )}

                {/* LinkedIn Placeholder / Link */}
                {hasLinkedin ? (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111A2E] px-4 py-3.5 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">LinkedIn</p>
                        <p className="text-sm font-medium text-slate-100 truncate">
                          {contact.linkedinUrl}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onRequestLinkEdit({
                        kind: 'contact-linkedin',
                        label: 'LinkedIn Profile URL',
                        currentUrl: contact.linkedinUrl,
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#111A2E] px-4 py-3.5 text-left transition-colors hover:border-[#60A5FA]/50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">LinkedIn Profile</p>
                        <p className="text-sm font-medium text-slate-200">
                          LinkedIn placeholder — click to add URL
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#60A5FA] shrink-0">
                      Set Link
                    </span>
                  </button>
                )}

                {/* GitHub Placeholder / Link */}
                {hasGithub ? (
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111A2E] px-4 py-3.5 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Github className="h-5 w-5 shrink-0 text-slate-200" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">GitHub</p>
                        <p className="text-sm font-medium text-slate-100 truncate">
                          {contact.githubUrl}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onRequestLinkEdit({
                        kind: 'contact-github',
                        label: 'GitHub Profile URL',
                        currentUrl: contact.githubUrl,
                      })
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#111A2E] px-4 py-3.5 text-left transition-colors hover:border-slate-500 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-5 w-5 shrink-0 text-slate-200" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">GitHub Profile</p>
                        <p className="text-sm font-medium text-slate-200">
                          GitHub placeholder — click to add URL
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-slate-300 shrink-0">
                      Set Link
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Accessible Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8">
                {submittedMessage ? (
                  <div className="py-6" role="status" aria-live="polite">
                    <div className="flex items-center gap-3 text-[#E2B866]">
                      <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold text-slate-50">
                        Message Prepared
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Thank you, <span className="font-semibold text-slate-100">{submittedMessage.name}</span>. Your inquiry regarding{' '}
                      <span className="font-semibold text-slate-100">"{submittedMessage.subject}"</span> has been captured cleanly.
                    </p>
                    <div className="mt-5 rounded-lg border border-slate-800 bg-[#0B1120] p-4 text-sm text-slate-300">
                      <p className="text-xs text-slate-400">Reply-To: {submittedMessage.email}</p>
                      <p className="mt-2 whitespace-pre-line">{submittedMessage.message}</p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E2B866] px-4 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:bg-[#ECC97F]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmittedMessage(null)}
                        className="inline-flex min-h-10 items-center rounded-lg border border-slate-700 bg-[#16213A] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={formValues.name}
                          onChange={(e) => {
                            setFormValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#E2B866] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formValues.email}
                          onChange={(e) => {
                            setFormValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#E2B866] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formValues.subject}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, subject: e.target.value }));
                          if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                        }}
                        placeholder="AI Internship Opportunity / Collaboration"
                        aria-invalid={Boolean(errors.subject)}
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#E2B866] focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formValues.message}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Share details about the opportunity, project, or discussion..."
                        aria-invalid={Boolean(errors.message)}
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#E2B866] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E2B866] px-6 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#ECC97F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B866] cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#090E1A] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-base font-bold text-slate-100">
              {name}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Aspiring AI Engineer · © {new Date().getFullYear()} {name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasGithub ? (
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111A2E] text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                aria-label="Configure GitHub profile link"
                onClick={() =>
                  onRequestLinkEdit({
                    kind: 'contact-github',
                    label: 'GitHub Profile URL',
                    currentUrl: contact.githubUrl,
                  })
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111A2E] text-slate-300 transition-colors hover:border-[#E2B866]/50 hover:text-[#E2B866] cursor-pointer"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {hasLinkedin ? (
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111A2E] text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                aria-label="Configure LinkedIn profile link"
                onClick={() =>
                  onRequestLinkEdit({
                    kind: 'contact-linkedin',
                    label: 'LinkedIn Profile URL',
                    currentUrl: contact.linkedinUrl,
                  })
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111A2E] text-slate-300 transition-colors hover:border-[#60A5FA]/50 hover:text-[#60A5FA] cursor-pointer"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {hasEmail ? (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111A2E] text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                aria-label="Configure email address"
                onClick={() =>
                  onRequestLinkEdit({
                    kind: 'contact-email',
                    label: 'Email Address',
                    currentUrl: contact.email,
                  })
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111A2E] text-slate-300 transition-colors hover:border-[#E2B866]/50 hover:text-[#E2B866] cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#111A2E] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#E2B866]" aria-hidden="true" />
              <span>Customize Links & Media</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
