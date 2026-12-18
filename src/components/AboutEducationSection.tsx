import { Compass, GraduationCap, MapPin, Target } from 'lucide-react';
import { ABOUT_PARAGRAPHS, EDUCATION_RECORD } from '../data/portfolioData';

export function AboutEducationSection() {
  return (
    <>
      {/* About Me / Career Objective */}
      <section
        id="about"
        className="border-b border-slate-800/70 bg-[#0D1426] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
                About Me
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
                Career Objective & Technical Direction
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Focused on applied AI engineering, backend fundamentals, and turning Generative AI concepts into practical software prototypes.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-slate-300"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#131C31] p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
                    <Compass className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>Currently Exploring</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    FastAPI, Flask, REST APIs, embeddings, vector databases, and Retrieval-Augmented Generation (RAG) workflows.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#131C31] p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
                    <Target className="h-4 w-4 text-[#E2B866]" aria-hidden="true" />
                    <span>Internship Goal</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Seeking hands-on AI Engineering internship opportunities to contribute to real products, learn production standards, and grow with engineering teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
              Education
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Academic Foundation
            </h2>
          </div>

          <div className="mt-8 rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2B866]/30 bg-[#16213A] text-[#E2B866]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-50">
                    {EDUCATION_RECORD.institution}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-200">
                    {EDUCATION_RECORD.degree} — {EDUCATION_RECORD.specialization}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {EDUCATION_RECORD.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 md:border-t-0 md:border-l md:pl-8 md:pt-0 shrink-0">
                <div>
                  <p className="text-xs text-slate-400">Current Year</p>
                  <p className="mt-1 font-display text-sm font-semibold text-slate-100">
                    {EDUCATION_RECORD.currentYear}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Expected Graduation</p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#E2B866]">
                    {EDUCATION_RECORD.expectedGraduation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
