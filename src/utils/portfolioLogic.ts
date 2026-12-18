import { ProjectItem, SkillCategory, SkillLevel } from '../data/portfolioData';

export type SkillFilter = 'all' | SkillLevel;
export type ProjectFilter = 'all' | 'ai-genai' | 'data-analytics' | 'algorithms';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function filterSkillCategories(
  categories: SkillCategory[],
  filter: SkillFilter,
): SkillCategory[] {
  if (filter === 'all') {
    return categories;
  }
  return categories
    .map((category) => ({
      ...category,
      skills: category.skills.filter((skill) => skill.level === filter),
    }))
    .filter((category) => category.skills.length > 0);
}

export function countSkillsByLevel(categories: SkillCategory[]): {
  total: number;
  working: number;
  foundational: number;
} {
  let total = 0;
  let working = 0;
  let foundational = 0;
  for (const cat of categories) {
    for (const skill of cat.skills) {
      total += 1;
      if (skill.level === 'working') {
        working += 1;
      } else {
        foundational += 1;
      }
    }
  }
  return { total, working, foundational };
}

export function filterProjects(
  projects: ProjectItem[],
  filter: ProjectFilter,
): ProjectItem[] {
  if (filter === 'all') {
    return projects;
  }
  return projects.filter((project) => project.filterGroup === filter);
}

export function isConfiguredExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidEmailAddress(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmailAddress(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject for your message.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues,
): string | null {
  if (!isValidEmailAddress(recipientEmail)) {
    return null;
  }
  const params = new URLSearchParams({
    subject: values.subject.trim(),
    body: `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`,
  });
  return `mailto:${recipientEmail.trim()}?${params.toString()}`;
}
