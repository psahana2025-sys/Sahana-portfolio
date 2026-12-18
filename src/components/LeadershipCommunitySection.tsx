import { Calendar, Flag, ImagePlus, ShieldCheck, Users } from 'lucide-react';
import {
  BadgeItem,
  HACKATHON_ACTIVITIES,
  LEADERSHIP_EXPERIENCE,
} from '../data/portfolioData';

interface LeadershipCommunitySectionProps {
  badges: BadgeItem[];
  onUploadBadgeImage: (badgeId: string, dataUrl: string) => void;
}

export function LeadershipCommunitySection({
  badges,
  onUploadBadgeImage,
}: LeadershipCommunitySectionProps) {
  const handleFileChange = (badgeId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadBadgeImage(badgeId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      {/* Leadership and Volunteering */}
      <section
        id="leadership"
        className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
              Leadership & Volunteering
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Student Technical Community Involvement
            </h2>
          </div>

          <div className="mt-8 rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#60A5FA]/30 bg-[#16213A] text-[#60A5FA]">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E2B866]">
                  {LEADERSHIP_EXPERIENCE.organization}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-50">
                  {LEADERSHIP_EXPERIENCE.position}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
                  {LEADERSHIP_EXPERIENCE.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Community & Achievements */}
      <section
        id="community"
        className="border-b border-slate-800/70 bg-[#0D1426] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
              Google Builders Hub & Hackathons
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Developer Community & Achievements
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              Verified membership milestones earned through Google Builders Hub alongside student hackathon participation.
            </p>
          </div>

          {/* Badge Gallery */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111A2E] p-5 transition-colors duration-150 hover:border-slate-700"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0B1120]">
                    {badge.imageUrl ? (
                      <img
                        src={badge.imageUrl}
                        alt={badge.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain p-3"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#60A5FA]/30 bg-[#131C31] text-[#60A5FA]">
                          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <p className="mt-3 text-xs font-medium text-slate-300">
                          Badge Screenshot Placeholder
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {badge.source}
                        </p>
                      </div>
                    )}

                    <label className="absolute right-2 bottom-2 inline-flex min-h-8 items-center gap-1 rounded-md border border-slate-700 bg-[#0B1120]/90 px-2 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-[#E2B866]/60 hover:text-[#E2B866] cursor-pointer">
                      <ImagePlus className="h-3 w-3" aria-hidden="true" />
                      <span>{badge.imageUrl ? 'Replace' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        aria-label={`Upload screenshot for ${badge.title}`}
                        onChange={(e) => handleFileChange(badge.id, e.target.files?.[0])}
                      />
                    </label>
                  </div>

                  <h3 className="mt-4 font-display text-sm font-bold leading-snug text-slate-100">
                    {badge.title}
                  </h3>
                </div>

                <div className="mt-3 flex items-center gap-1.5 border-t border-slate-800/80 pt-3 font-mono text-xs tabular-nums text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-[#E2B866]" aria-hidden="true" />
                  <span>{badge.dateLabel}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Hackathon Participation */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {HACKATHON_ACTIVITIES.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 rounded-xl border border-slate-800 bg-[#111A2E] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#16213A] text-[#E2B866]">
                  <Flag className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#60A5FA]">
                    Hackathon Participation
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-100">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{activity.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
