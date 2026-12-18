import { useEffect, useState } from 'react';
import {
  INITIAL_PORTFOLIO_CONFIG,
  PortfolioConfig,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { LeadershipCommunitySection } from './components/LeadershipCommunitySection';
import { AiToolsAndPersonalSection } from './components/AiToolsAndPersonalSection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import {
  LinkEditTarget,
  LinkSetupModal,
  PortfolioCustomizerModal,
} from './components/Modals';

const STORAGE_KEY = 'sahana_portfolio_config_v3';

function loadSavedConfig(): PortfolioConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PORTFOLIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PortfolioConfig>;
    return {
      ...INITIAL_PORTFOLIO_CONFIG,
      ...parsed,
      profile: {
        ...INITIAL_PORTFOLIO_CONFIG.profile,
        ...(parsed.profile ?? {}),
        photoUrl:
          parsed.profile?.photoUrl || INITIAL_PORTFOLIO_CONFIG.profile.photoUrl,
        resumePdfPath: INITIAL_PORTFOLIO_CONFIG.profile.resumePdfPath,
      },
      contact: {
        ...INITIAL_PORTFOLIO_CONFIG.contact,
        ...(parsed.contact ?? {}),
      },
      personal: {
        ...INITIAL_PORTFOLIO_CONFIG.personal,
        ...(parsed.personal ?? {}),
      },
      projects: parsed.projects ?? INITIAL_PORTFOLIO_CONFIG.projects,
      certifications:
        parsed.certifications ?? INITIAL_PORTFOLIO_CONFIG.certifications,
      badges: parsed.badges ?? INITIAL_PORTFOLIO_CONFIG.badges,
    };
  } catch {
    return INITIAL_PORTFOLIO_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<PortfolioConfig>(loadSavedConfig);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [linkEditTarget, setLinkEditTarget] = useState<LinkEditTarget | null>(
    null,
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues for large client-side preview images
    }
  }, [config]);

  const handleUploadPhoto = (dataUrl: string) => {
    setConfig((prev) => ({
      ...prev,
      profile: { ...prev.profile, photoUrl: dataUrl },
    }));
  };

  const handleUploadProjectScreenshot = (projectId: string, dataUrl: string) => {
    setConfig((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, screenshotUrl: dataUrl } : p,
      ),
    }));
  };

  const handleUploadBadgeImage = (badgeId: string, dataUrl: string) => {
    setConfig((prev) => ({
      ...prev,
      badges: prev.badges.map((b) =>
        b.id === badgeId ? { ...b, imageUrl: dataUrl } : b,
      ),
    }));
  };

  const handleSaveLink = (target: LinkEditTarget, newValue: string) => {
    setConfig((prev) => {
      if (target.kind === 'project-github' && target.itemId) {
        return {
          ...prev,
          projects: prev.projects.map((p) =>
            p.id === target.itemId ? { ...p, githubUrl: newValue } : p,
          ),
        };
      }
      if (target.kind === 'project-demo' && target.itemId) {
        return {
          ...prev,
          projects: prev.projects.map((p) =>
            p.id === target.itemId ? { ...p, liveDemoUrl: newValue } : p,
          ),
        };
      }
      if (target.kind === 'cert-link' && target.itemId) {
        return {
          ...prev,
          certifications: prev.certifications.map((c) =>
            c.id === target.itemId ? { ...c, credentialUrl: newValue } : c,
          ),
        };
      }
      if (target.kind === 'contact-email') {
        return { ...prev, contact: { ...prev.contact, email: newValue } };
      }
      if (target.kind === 'contact-linkedin') {
        return { ...prev, contact: { ...prev.contact, linkedinUrl: newValue } };
      }
      if (target.kind === 'contact-github') {
        return { ...prev, contact: { ...prev.contact, githubUrl: newValue } };
      }
      return prev;
    });
  };

  const handleResetDefaults = () => {
    setConfig(INITIAL_PORTFOLIO_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC]">
      <Navbar
        brandName={config.profile.name}
        resumePdfPath={config.profile.resumePdfPath}
      />

      <main>
        <HeroSection
          name={config.profile.name}
          role={config.profile.role}
          intro={config.profile.intro}
          photoUrl={config.profile.photoUrl}
          onUploadPhoto={handleUploadPhoto}
        />

        <AboutEducationSection />

        <SkillsSection />

        <ProjectsSection
          projects={config.projects}
          onRequestLinkEdit={setLinkEditTarget}
          onUploadScreenshot={handleUploadProjectScreenshot}
        />

        <CertificationsSection
          certifications={config.certifications}
          onRequestLinkEdit={setLinkEditTarget}
        />

        <LeadershipCommunitySection
          badges={config.badges}
          onUploadBadgeImage={handleUploadBadgeImage}
        />

        <AiToolsAndPersonalSection
          personal={config.personal}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <ContactAndFooterSection
          name={config.profile.name}
          contact={config.contact}
          onRequestLinkEdit={setLinkEditTarget}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />
      </main>

      {linkEditTarget && (
        <LinkSetupModal
          target={linkEditTarget}
          onSave={handleSaveLink}
          onClose={() => setLinkEditTarget(null)}
        />
      )}

      {customizerOpen && (
        <PortfolioCustomizerModal
          config={config}
          onUpdateConfig={setConfig}
          onResetDefaults={handleResetDefaults}
          onClose={() => setCustomizerOpen(false)}
        />
      )}
    </div>
  );
}
