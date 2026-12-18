import { ChangeEvent, useRef } from 'react';
import { ArrowDownRight, Mail, Upload, User } from 'lucide-react';

interface HeroSectionProps {
  name: string;
  role: string;
  intro: string;
  photoUrl: string;
  onUploadPhoto: (dataUrl: string) => void;
}

export function HeroSection({
  name,
  role,
  intro,
  photoUrl,
  onUploadPhoto,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#0B1120] bg-subtle-grid scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Identity & Introduction */}
          <div className="animate-fade-up lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-[#60A5FA]">
              Aditya University · B.Tech AIML · Class of 2029
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-50 text-balance sm:text-5xl lg:text-6xl">
              {name}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold leading-snug text-[#E2B866] sm:text-xl">
              {role}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E2B866] px-6 py-3 text-sm font-semibold text-[#0B1120] transition-colors duration-150 hover:bg-[#ECC97F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B866] whitespace-nowrap shrink-0"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 bg-[#131C31] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-[#19243E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Profile Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-slate-800 bg-[#111A2E]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0D1527]">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={`${name} profile portrait`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_22%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between text-xs font-mono text-slate-500">
                      <span>PORTRAIT</span>
                      <span>AIML · 2029</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#E2B866]/35 bg-[#131F38] shadow-inner">
                        <span className="font-display text-3xl font-bold tracking-tight text-[#E2B866]">
                          PS
                        </span>
                      </div>
                      <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-slate-200">
                        <User className="h-4 w-4 text-[#E2B866]" aria-hidden="true" />
                        <span>{name}</span>
                      </div>
                      <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-slate-400">
                        Aditya University · B.Tech AIML
                      </p>
                    </div>

                    <div className="w-full border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                      Surampalem, Andhra Pradesh
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Upload profile photograph"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-4 py-3">
                <span className="text-xs text-slate-400">
                  {photoUrl ? 'Pulavarthy Sahana · AIML' : 'Profile photo slot'}
                </span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-700 bg-[#16213A] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#E2B866]/50 hover:text-[#E2B866] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B866] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
