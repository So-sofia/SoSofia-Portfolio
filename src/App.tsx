import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ContactModal, ProfileEditorModal, ResumeModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { DEFAULT_PROFILE_DATA, ProfileData } from './data/portfolioData';

const STORAGE_KEY = 'sofiastudio_profile_v1';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROFILE_DATA, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors and fall back to default profile
    }
    return DEFAULT_PROFILE_DATA;
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0B0B]">
      <Navbar brandTitle={profile.brandTitle} onOpenContact={() => setContactOpen(true)} />

      <main>
        <Hero profile={profile} onOpenContact={() => setContactOpen(true)} />

        <Services services={profile.services} onOpenContact={() => setContactOpen(true)} />

        <About
          profile={profile}
          onOpenResume={() => setResumeOpen(true)}
          onOpenEditor={() => setEditorOpen(true)}
        />

        <Portfolio works={profile.works} socialChannels={profile.socialChannels} />

        <Experience
          experiences={profile.experiences}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <Footer
        profile={profile}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        email={profile.email}
        wechat={profile.phoneOrWechat}
      />

      <ProfileEditorModal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        profile={profile}
        onSave={(updated) => setProfile(updated)}
        onReset={handleReset}
      />
    </div>
  );
}
