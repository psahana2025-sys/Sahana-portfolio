import { useState } from 'react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import {
  SkillFilter,
  countSkillsByLevel,
  filterSkillCategories,
} from '../utils/portfolioLogic';

function renderCategoryIcon(iconKey: SkillCategory['iconKey']) {
  const iconClass = 'h-5 w-5 text-[#E2B866]';
  switch (iconKey) {
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'server':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const counts = countSkillsByLevel(SKILL_CATEGORIES);
  const visibleCategories = filterSkillCategories(SKILL_CATEGORIES, filter);

  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 bg-[#0D1426] py-16 sm:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B866]">
              Technical Skills
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Core Capabilities & Learning Stack
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              Clearly organized between practical working skills and foundational technologies currently being explored—without arbitrary percentage ratings.
            </p>
          </div>

          {/* Interactive Skill Filter Control */}
          <div
            role="group"
            aria-label="Filter skills by depth"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#18243E] text-[#E2B866]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All ({counts.total})
            </button>
            <button
              type="button"
              onClick={() => setFilter('working')}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'working'
                  ? 'bg-[#18243E] text-[#E2B866]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Working Knowledge ({counts.working})
            </button>
            <button
              type="button"
              onClick={() => setFilter('foundational')}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'foundational'
                  ? 'bg-[#18243E] text-[#60A5FA]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Foundational & Exploring ({counts.foundational})
            </button>
          </div>
        </div>

        {/* Category Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col rounded-xl border border-slate-800 bg-[#111A2E] p-6 transition-colors duration-150 hover:border-slate-700"
            >
              <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#16213A]">
                  {renderCategoryIcon(category.iconKey)}
                </div>
                <h3 className="font-display text-base font-bold text-slate-100">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-4 divide-y divide-slate-800/60">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm font-medium text-slate-200">
                      {skill.name}
                    </span>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        skill.level === 'working'
                          ? 'text-[#E2B866]'
                          : 'text-[#60A5FA]'
                      }`}
                    >
                      {skill.level === 'working' ? 'Working' : 'Foundational'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
