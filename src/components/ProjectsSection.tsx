import { useState } from 'react';
import { ExternalLink, FolderGit2, ImagePlus } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import {
  ProjectFilter,
  filterProjects,
  isConfiguredExternalUrl,
} from '../utils/portfolioLogic';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onRequestLinkEdit: (target: {
    kind: 'project-github' | 'project-demo';
    itemId: string;
    label: string;
    currentUrl: string;
  }) => void;
  onUploadScreenshot: (projectId: string, dataUrl: string) => void;
}

export function ProjectsSection({
  projects,
  onRequestLinkEdit,
  onUploadScreenshot,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const visibleProjects = filterProjects(projects, filter);

  const handleImagePick = (projectId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadScreenshot(projectId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
              Projects
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Selected Engineering & AI Prototypes
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              Practical prototypes across Generative AI, freight analytics, large-dataset consumption exploration, and algorithmic compression.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#111A2E] p-1 self-start lg:self-auto"
          >
            {[
              { key: 'all' as const, label: 'All (4)' },
              { key: 'ai-genai' as const, label: 'AI & GenAI' },
              { key: 'data-analytics' as const, label: 'Data Analytics' },
              { key: 'algorithms' as const, label: 'C++ & DSA' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#18243E] text-[#E2B866]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visibleProjects.map((project) => {
            const hasGithub = isConfiguredExternalUrl(project.githubUrl);
            const hasDemo = isConfiguredExternalUrl(project.liveDemoUrl);

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111A2E] transition-colors duration-150 hover:border-slate-700"
              >
                <div>
                  <div className="relative">
                    <ProjectVisual project={project} />
                    <label
                      className="absolute right-3 bottom-3 inline-flex min-h-8 items-center gap-1.5 rounded-md border border-slate-700/90 bg-[#0B1120]/85 px-2.5 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm transition-colors hover:border-[#E2B866]/60 hover:text-[#E2B866] cursor-pointer"
                    >
                      <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.screenshotUrl ? 'Replace Shot' : 'Add Screenshot'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        aria-label={`Upload screenshot for ${project.title}`}
                        onChange={(e) => handleImagePick(project.id, e.target.files?.[0])}
                      />
                    </label>
                  </div>

                  <div className="p-6">
                    {/* Unboxed metadata line per Zero-Pill Discipline */}
                    <p className="text-xs font-medium text-[#60A5FA]">
                      {project.category}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-slate-50">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Key Features
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-sm text-slate-300">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E2B866]"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800/80 px-6 py-5">
                  <p className="text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">Technologies: </span>
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#16213A] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-[#1D2B4A] whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-4 w-4 text-[#E2B866]" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onRequestLinkEdit({
                            kind: 'project-github',
                            itemId: project.id,
                            label: `${project.title} — GitHub Repository`,
                            currentUrl: project.githubUrl,
                          })
                        }
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#16213A] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#E2B866]/60 hover:text-[#E2B866] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <FolderGit2 className="h-4 w-4 text-[#E2B866]" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </button>
                    )}

                    {hasDemo ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#E2B866] px-4 py-2 text-xs font-semibold text-[#0B1120] transition-colors hover:bg-[#ECC97F] whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onRequestLinkEdit({
                            kind: 'project-demo',
                            itemId: project.id,
                            label: `${project.title} — Live Demo`,
                            currentUrl: project.liveDemoUrl,
                          })
                        }
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E2B866]/45 bg-[#E2B866]/10 px-4 py-2 text-xs font-semibold text-[#E2B866] transition-colors hover:bg-[#E2B866]/20 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
