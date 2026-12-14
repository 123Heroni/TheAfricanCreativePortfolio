import { useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { navigation, site, uiCopy } from '../content';
import { clearSavedHomeScroll } from '../utils/scroll';
import { Arrow } from './Arrow';
import { CINEMA_EASE } from './Unveil';

type SiteHeaderProps = {
  overlay?: boolean;
};

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleWordmarkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    clearSavedHomeScroll();
    if (location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    clearSavedHomeScroll();

    if (location.pathname === '/') {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView();
      }
      return;
    }

    navigate('/', { state: { scrollTo: targetId } });
  };

  return (
    <motion.header
      className={overlay ? 'jx-header jx-header--overlay' : 'jx-header'}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: overlay ? 0.95 : 0,
        ease: CINEMA_EASE,
      }}
    >
      <Link to="/" className="jx-wordmark" onClick={handleWordmarkClick}>
        <img
          src={site.studio.markSrc}
          alt=""
          aria-hidden="true"
          width={26}
          height={26}
          className="jx-wordmark__logo"
        />
        <span>{site.name.toUpperCase()}</span>
      </Link>

      <nav aria-label="Main" className="jx-nav">
        {navigation.links.map((item) => (
          <a
            key={item.targetId}
            href={`#${item.targetId}`}
            className="navl"
            onClick={(event) => handleSectionClick(event, item.targetId)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a href={`mailto:${site.email}`} className="jx-header__cta">
        <span className="jx-header__cta-icon" aria-hidden="true">
          <Arrow />
        </span>
        <span>{uiCopy.contactButton}</span>
      </a>

      <button
        type="button"
        className="jx-menu-btn"
        aria-expanded={menuOpen}
        aria-controls="jx-mobile-menu"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
        <span>{menuOpen ? 'Close' : 'Menu'}</span>
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="jx-mobile-menu"
            className="jx-mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: CINEMA_EASE }}
          >
            <nav aria-label="Mobile" className="jx-mobile-drawer__nav">
              {navigation.links.map((item, idx) => (
                <motion.a
                  key={item.targetId}
                  href={`#${item.targetId}`}
                  className="jx-mobile-drawer__link"
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.06 + idx * 0.055,
                    ease: CINEMA_EASE,
                  }}
                  onClick={(event) => handleSectionClick(event, item.targetId)}
                >
                  <span>{item.label}</span>
                  <Arrow />
                </motion.a>
              ))}
            </nav>
            <motion.a
              href={`mailto:${site.email}`}
              className="btn btn--yellow jx-mobile-drawer__cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.28, ease: CINEMA_EASE }}
              onClick={() => setMenuOpen(false)}
            >
              <span>{uiCopy.contactButton}</span>
              <Arrow />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
