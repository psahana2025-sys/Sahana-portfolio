import { FormEvent, useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolioData';
import { isConfiguredExternalUrl, isValidEmailAddress } from '../utils/portfolioLogic';

export interface LinkEditTarget {
  kind:
    | 'project-github'
    | 'project-demo'
    | 'cert-link'
    | 'contact-email'
    | 'contact-linkedin'
    | 'contact-github';
  itemId?: string;
  label: string;
  currentUrl: string;
}

interface LinkSetupModalProps {
  target: LinkEditTarget;
  onSave: (target: LinkEditTarget, newValue: string) => void;
  onClose: () => void;
}

export function LinkSetupModal({ target, onSave, onClose }: LinkSetupModalProps) {
  const [value, setValue] = useState(target.currentUrl);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const isEmail = target.kind === 'contact-email';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      onSave(target, '');
      onClose();
      return;
    }
    if (isEmail) {
      if (!isValidEmailAddress(trimmed)) {
        setError('Please enter a valid email address (e.g. name@example.com).');
        return;
      }
    } else if (!isConfiguredExternalUrl(trimmed)) {
      setError('Please enter a full URL starting with https:// or http://.');
      return;
    }
    onSave(target, trimmed);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0F172A] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E2B866]">
              Editable Link Placeholder
            </p>
            <h2 id="link-modal-title" className="mt-1 font-display text-lg font-bold text-slate-50">
              {target.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close link editor"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          No fabricated URL is included. Add your actual {isEmail ? 'email address' : 'URL'} below to test it live (saved locally in this browser), or edit{' '}
          <code className="font-mono text-slate-200">src/data/portfolioData.ts</code> before deploying.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="link-input" className="block text-xs font-semibold text-slate-300">
              {isEmail ? 'Email Address' : 'Destination URL'}
            </label>
            <input
              id="link-input"
              type={isEmail ? 'email' : 'url'}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              placeholder={isEmail ? 'you@example.com' : 'https://github.com/username/repo'}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#E2B866] focus:outline-none"
            />
            {error && (
              <p className="mt-1.5 text-xs text-rose-400" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-10 rounded-lg bg-[#E2B866] px-4 py-2 text-xs font-semibold text-[#0B1120] hover:bg-[#ECC97F] cursor-pointer"
            >
              Save Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface PortfolioCustomizerModalProps {
  config: PortfolioConfig;
  onUpdateConfig: (next: PortfolioConfig) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export function PortfolioCustomizerModal({
  config,
  onUpdateConfig,
  onResetDefaults,
  onClose,
}: PortfolioCustomizerModalProps) {
  const [email, setEmail] = useState(config.contact.email);
  const [linkedinUrl, setLinkedinUrl] = useState(config.contact.linkedinUrl);
  const [githubUrl, setGithubUrl] = useState(config.contact.githubUrl);
  const [languages, setLanguages] = useState(config.personal.languages.join(', '));
  const [nationality, setNationality] = useState(config.personal.nationality);
  const [dateOfBirth, setDateOfBirth] = useState(config.personal.dateOfBirth);
  const [gender, setGender] = useState(config.personal.gender);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onUpdateConfig({
      ...config,
      contact: {
        email: email.trim(),
        linkedinUrl: linkedinUrl.trim(),
        githubUrl: githubUrl.trim(),
      },
      personal: {
        languages: languages
          .split(',')
          .map((l) => l.trim())
          .filter(Boolean),
        nationality: nationality.trim() || config.personal.nationality,
        dateOfBirth: dateOfBirth.trim() || config.personal.dateOfBirth,
        gender: gender.trim() || config.personal.gender,
      },
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <h2 id="customizer-modal-title" className="font-display text-lg font-bold text-slate-50">
            Customize Links & Personal Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-5">
          <p className="text-xs leading-relaxed text-slate-400">
            Changes made here are saved in your browser so you can preview them immediately. For permanent deployment on GitHub Pages or Vercel, update{' '}
            <code className="font-mono text-slate-200">src/data/portfolioData.ts</code>.
          </p>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E2B866]">
              Contact & Social URLs
            </h3>
            <div>
              <label htmlFor="custom-email" className="block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <input
                id="custom-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="custom-linkedin" className="block text-xs font-medium text-slate-300">
                LinkedIn Profile URL
              </label>
              <input
                id="custom-linkedin"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="custom-github" className="block text-xs font-medium text-slate-300">
                GitHub Profile URL
              </label>
              <input
                id="custom-github"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-800 pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
              Personal Details
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="custom-languages" className="block text-xs font-medium text-slate-300">
                  Languages (comma-separated)
                </label>
                <input
                  id="custom-languages"
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="custom-nationality" className="block text-xs font-medium text-slate-300">
                  Nationality
                </label>
                <input
                  id="custom-nationality"
                  type="text"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="custom-dob" className="block text-xs font-medium text-slate-300">
                  Date of Birth
                </label>
                <input
                  id="custom-dob"
                  type="text"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="custom-gender" className="block text-xs font-medium text-slate-300">
                  Gender
                </label>
                <input
                  id="custom-gender"
                  type="text"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-[#E2B866] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => {
                onResetDefaults();
                onClose();
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All Customizations</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-10 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-10 rounded-lg bg-[#E2B866] px-5 py-2 text-xs font-semibold text-[#0B1120] hover:bg-[#ECC97F] cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
