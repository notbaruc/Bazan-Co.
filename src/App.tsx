import { memo, useCallback, useEffect, useState } from 'react';
import i18n, {
  resolveInitialLanguage,
  syncDocumentLanguageMeta,
  type SupportedLanguage,
} from './i18n/config';
import { initGoogleAnalytics, setAnalyticsEnabled } from './utils/analytics';
import { Navbar } from './components/Navbar';
import { Sections as PageSections } from './components/Sections';
import {
  ContactSection as Contact,
  CookieBanner,
  FooterSection,
  PrivacyModal,
} from './components/ConversionSection';

const ContactSection = memo(Contact);
const Sections = memo(PageSections);
const COOKIE_STORAGE_KEY = 'bazan_cookie_consent';

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  useEffect(() => {
    const initialLang = resolveInitialLanguage();
    if (i18n.language !== initialLang) {
      void i18n.changeLanguage(initialLang);
    }
    syncDocumentLanguageMeta(initialLang);

    const onPopState = () => {
      const pathLang: SupportedLanguage =
        window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')
          ? 'en'
          : 'es';
      void i18n.changeLanguage(pathLang);
      syncDocumentLanguageMeta(pathLang);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved === 'accepted') {
        initGoogleAnalytics();
      } else if (!saved) {
        setCookieBannerVisible(true);
      }
    } catch {
      setCookieBannerVisible(true);
    }
  }, []);

  const handleCookieChoice = (choice: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignorar si almacenamiento restringido
    }
    if (choice === 'accepted') {
      initGoogleAnalytics();
    }
    if (choice === 'rejected') setAnalyticsEnabled(false);
    setCookieBannerVisible(false);
  };

  return (
    <div className="min-h-screen bg-bg text-ink-secondary">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Sections />
        <ContactSection onOpenPrivacy={openPrivacy} />
      </main>

      <FooterSection
        onOpenPrivacy={openPrivacy}
        onOpenCookies={() => setCookieBannerVisible(true)}
      />

      <CookieBanner
        visible={cookieBannerVisible}
        onAccept={() => handleCookieChoice('accepted')}
        onReject={() => handleCookieChoice('rejected')}
        onOpenPrivacy={openPrivacy}
      />

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
