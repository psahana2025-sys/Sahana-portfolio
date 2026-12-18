import { Pencil } from 'lucide-react';
import { AI_TOOLS_EXPLORED, PersonalDetails } from '../data/portfolioData';

interface AiToolsAndPersonalSectionProps {
  personal: PersonalDetails;
  onOpenCustomizer: () => void;
}

export function AiToolsAndPersonalSection({
  personal,
  onOpenCustomizer,
}: AiToolsAndPersonalSectionProps) {
  return (
    <>
      {/* AI Tools I Explore */}
      <section
        id="ai-tools"
        className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
              AI Ecosystem
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              AI Tools I Explore
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              Models, developer environments, and prototyping platforms I regularly experiment with while building projects.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AI_TOOLS_EXPLORED.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-[#111A2E] p-4 transition-colors duration-150 hover:border-slate-700"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#16213A] font-mono text-xs font-semibold text-[#E2B866]">
                  {tool.monogram}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-slate-100 truncate">
                    {tool.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400 truncate">
                    {tool.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Personal Details */}
      <section
        aria-label="Personal details"
        className="border-b border-slate-800/70 bg-[#0D1426] py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
              <div>
                <h2 className="font-display text-base font-bold text-slate-100">
                  Personal Details
                </h2>
                <p className="text-xs text-slate-400">
                  Additional background information
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCustomizer}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#16213A] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#E2B866]/60 hover:text-[#E2B866] cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Details</span>
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-slate-400">Languages</dt>
                <dd className="mt-1 text-sm font-medium text-slate-100">
                  {personal.languages.join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Nationality</dt>
                <dd className="mt-1 text-sm font-medium text-slate-100">
                  {personal.nationality}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Date of Birth</dt>
                <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-slate-100">
                  {personal.dateOfBirth}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Gender</dt>
                <dd className="mt-1 text-sm font-medium text-slate-100">
                  {personal.gender}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
