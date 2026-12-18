import { Award, ExternalLink } from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import { isConfiguredExternalUrl } from '../utils/portfolioLogic';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
  onRequestLinkEdit: (target: {
    kind: 'cert-link';
    itemId: string;
    label: string;
    currentUrl: string;
  }) => void;
}

export function CertificationsSection({
  certifications,
  onRequestLinkEdit,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="border-b border-slate-800/70 bg-[#0D1426] py-16 sm:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
            Certifications & Workshops
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Courses, Training & Workshops
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            Completed courses and hands-on workshops across cloud generative AI, database systems, and AI tooling.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => {
            const hasUrl = isConfiguredExternalUrl(cert.credentialUrl);

            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111A2E] p-6 transition-colors duration-150 hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 shrink-0 text-[#E2B866]" aria-hidden="true" />
                      <span className="text-xs font-medium text-[#60A5FA]">
                        {cert.kind} · {cert.issuer}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-slate-100">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {cert.details}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  {hasUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#E2B866] transition-colors hover:text-[#FDE68A]"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onRequestLinkEdit({
                          kind: 'cert-link',
                          itemId: cert.id,
                          label: cert.title,
                          currentUrl: cert.credentialUrl,
                        })
                      }
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-[#E2B866] cursor-pointer"
                    >
                      <span>Add / Edit Certificate Link</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
