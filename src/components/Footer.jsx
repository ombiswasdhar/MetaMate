import React from 'react';
import KilnWordmarkFooter from './ui/kiln-wordmark-footer';

export default function Footer({ onTabChange }) {
  const handleLinkClick = (label, href) => {
    if (!href) return;

    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (href.startsWith('mailto:')) {
      window.location.href = href;
      return;
    }

    if (onTabChange) {
      if (href === '/cmmembers' || label === 'Community') {
        onTabChange('community');
        window.history.pushState({}, '', '/cmmembers');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (href === '/mentorship-page' || label === 'Mentorship') {
        onTabChange('mentorship');
        window.history.pushState({}, '', '/mentorship-page');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (href === '/asmembers' || label === 'Alliances') {
        onTabChange('alliances');
        window.history.pushState({}, '', '/asmembers');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (href === '/job-listing' || label === 'Jobs') {
        onTabChange('jobs');
        window.history.pushState({}, '', '/job-listing');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (href === '/events' || label === 'Events') {
        onTabChange('events');
        window.history.pushState({}, '', '/events');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (href === '/hotspot' || label === 'HotSpot') {
        onTabChange('hotspot');
        window.history.pushState({}, '', '/hotspot');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (href === '/aboutus' || label === 'About Us') {
        onTabChange('about');
        window.history.pushState({}, '', '/aboutus');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      <KilnWordmarkFooter
        brand="MettaMate"
        wordmark="mettamate"
        motto={["Movement for", "Ambedkarites"]}
        address={[
          "Global Ambedkarite Community",
          "↳ Connecting 52+ Chapters",
          "Bellevue, WA & Worldwide"
        ]}
        navigationTitle="Platform"
        navigation={[
          [
            { label: "Community", href: "/cmmembers" },
            { label: "Mentorship", href: "/mentorship-page" },
            { label: "Alliances", href: "/asmembers" },
          ],
          [
            { label: "Jobs", href: "/job-listing" },
            { label: "Events", href: "/events" },
            { label: "HotSpot", href: "/hotspot" },
          ],
          [
            { label: "About Us", href: "/aboutus" },
            { label: "Our Vision", href: "#vision" },
            { label: "Guidelines", href: "#guidelines" },
          ],
          [
            { label: "Help & FAQ", href: "#faq" },
            { label: "Support", href: "mailto:support@mettamate.ai" },
            { label: "Chapters", href: "#chapters" },
          ]
        ]}
        followTitle="Connect"
        socials={[
          [
            { label: "LinkedIn", href: "https://linkedin.com" },
            { label: "Instagram", href: "https://instagram.com" },
          ],
          [
            { label: "Facebook", href: "https://facebook.com" },
            { label: "X / Twitter", href: "https://x.com" },
            { label: "YouTube", href: "https://youtube.com" },
          ]
        ]}
        year={2026}
        registry="MettaMate AI · Empowering Community Personal & Professional Growth"
        legal={[
          { label: "Privacy Policy", href: "#privacy" },
          { label: "Terms of Service", href: "#terms" },
          { label: "Security & Trust", href: "#security" },
        ]}
        surface="#2563eb"
        deep="#091325"
        ink="#ffffff"
        paper="#091325"
        fontSans='"Plus Jakarta Sans", Lato, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        onLinkClick={handleLinkClick}
        onBackToTop={handleBackToTop}
      />
    </div>
  );
}
