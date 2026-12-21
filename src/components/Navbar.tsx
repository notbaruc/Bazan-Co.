import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MenuIcon, CloseIcon } from './ui/Icons';

export function Brand() {
  return (
    <a className="brand" href="#hero">
      <img src="/img/baza.svg" alt="BAZA." width="130" height="34" />
    </a>
  );
}

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const en = i18n.language === 'en';
  return (
    <header className="mast">
      <a className="skip" href="#main-content">
        {t('nav.skipToContent')}
      </a>
      <nav
        className="wrap mast-inner"
        aria-label={t('nav.mainAria')}
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Brand />
        <div className={'nav-links ' + (open ? 'opened' : '')} id="nav-links">
          {['servicios', 'problema', 'portafolio', 'proceso', 'contacto'].map((id) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
              {t('nav.items.' + id)}
            </a>
          ))}
        </div>
        <div className="controls">
          <a href="/" hrefLang="es" aria-current={!en ? 'page' : undefined}>
            ES
          </a>
          <span>/</span>
          <a href="/en/" hrefLang="en" aria-current={en ? 'page' : undefined}>
            EN
          </a>
        </div>
        <button
          className="menu"
          ref={toggle}
          aria-controls="nav-links"
          aria-expanded={open}
          aria-label={t(open ? 'nav.closeMenu' : 'nav.openMenu')}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
    </header>
  );
}
