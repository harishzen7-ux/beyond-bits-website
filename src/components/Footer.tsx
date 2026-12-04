import React from 'react';

type ContactIconName = 'instagram' | 'linkedin' | 'email';

interface ContactLink {
  label: string;
  href?: string;
  icon: ContactIconName;
}

const CONTACT_DESTINATIONS = {
  instagram: {
    handle: 'bnb_rec',
    url: 'https://www.instagram.com/bnb_rec?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==',
  },
  linkedin: 'https://www.linkedin.com/company/bnbrec/',
  email: 'bnb.rec@rajalakshmi.edu.in',
};

const footerNavigation = [
  { name: 'Home', path: '#home' },
  { name: 'Inside BNB', path: '#inside-bnb' },
  { name: 'Vision & Mission', path: '#vision-mission' },
  { name: 'Team', path: '#team' },
];

const contactLinks: ContactLink[] = [
  {
    label: CONTACT_DESTINATIONS.instagram.handle,
    href: CONTACT_DESTINATIONS.instagram.url,
    icon: 'instagram',
  },
  {
    label: 'BNB REC',
    href: CONTACT_DESTINATIONS.linkedin || undefined,
    icon: 'linkedin',
  },
  {
    label: CONTACT_DESTINATIONS.email,
    href: CONTACT_DESTINATIONS.email
      ? `mailto:${CONTACT_DESTINATIONS.email}`
      : undefined,
    icon: 'email',
  },
];

const ContactIcon: React.FC<{ name: ContactIconName }> = ({ name }) => {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="0.7" />
      </svg>
    );
  }

  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M7.5 10v7M7.5 7.2v.1M11 17v-7m0 3c0-4 5-4 5 0v4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
};

export const Footer: React.FC = () => (
  <footer className="bnb-footer">
    <div className="fluid-container bnb-footer__inner">
      <div className="bnb-footer__columns">
        <section className="bnb-footer__brand" aria-label="Beyond Bits">
          <a className="bnb-footer__wordmark" href="#home" aria-label="Beyond Bits home">
            BNB
          </a>
          <p className="bnb-footer__tagline">SHAPE WHAT’S NEXT</p>
          <div className="bnb-footer__location">
            <p>Rajalakshmi Engineering College</p>
            <p>Chennai, India</p>
          </div>
        </section>

        <nav className="bnb-footer__index" aria-label="Footer navigation">
          <h2 className="bnb-footer__heading">INDEX</h2>
          <ul className="bnb-footer__link-list">
            {footerNavigation.map((item) => (
              <li key={item.path}>
                <a className="bnb-footer__link" href={item.path}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="bnb-footer__connect" aria-labelledby="bnb-footer-connect">
          <h2 className="bnb-footer__heading" id="bnb-footer-connect">CONNECT</h2>
          <ul className="bnb-footer__contact-list">
            {contactLinks.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a
                    className="bnb-footer__contact-link"
                    href={item.href}
                    aria-label={item.icon === 'instagram'
                      ? `Instagram ${item.label}`
                      : item.icon === 'email'
                        ? `Email ${item.label}`
                        : item.label}
                    target={item.icon === 'email' ? undefined : '_blank'}
                    rel={item.icon === 'email' ? undefined : 'noreferrer'}
                  >
                    <ContactIcon name={item.icon} />
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <div className="bnb-footer__contact-link">
                    <ContactIcon name={item.icon} />
                    <span>{item.label}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="bnb-footer__bottom">
        <p>© {new Date().getFullYear()} Beyond Bits. All rights reserved.</p>
        <p className="bnb-footer__descriptor">The Quantum and Future Computing Club</p>
      </div>
    </div>
  </footer>
);
