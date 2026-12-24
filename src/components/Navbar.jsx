import { useEffect, useRef, useState } from 'react';
import { Menu, Download } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData.js';

export default function Navbar() {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const [isWide, setIsWide] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastCollapsedWidthRef = useRef(0);

  // Sync aria-expanded with native popover toggle events
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const onToggle = (event) => {
      setMenuOpen(event.newState === 'open');
    };
    menu.addEventListener('toggle', onToggle);
    return () => menu.removeEventListener('toggle', onToggle);
  }, []);

  // Scrolled header background polish
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Measure whether inline nav fits cleanly without a hard-coded breakpoint
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');

    const measure = (force = false) => {
      const currentWidth = header.clientWidth;
      if (!force && !header.classList.contains('is-wide') && currentWidth <= lastCollapsedWidthRef.current) {
        return;
      }

      const wasOpen = supportsPopover && menu.matches?.(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        setIsWide(true);
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
        lastCollapsedWidthRef.current = 0;
      } else {
        setIsWide(false);
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        lastCollapsedWidthRef.current = currentWidth;
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    measure(true);

    const ro = new ResizeObserver(() => measure(false));
    ro.observe(header);
    ro.observe(menu);
    document.fonts?.ready?.then(() => measure(true));

    return () => ro.disconnect();
  }, []);

  // Scrollspy: native :target-current when supported, IntersectionObserver fallback otherwise
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const navLinks = Array.from(menu.querySelectorAll('a[href^="#"]'));
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports?.('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = menu.querySelector('a:target-current');
        navLinks.forEach((link) => {
          link.setAttribute('aria-current', link === currentLink ? 'true' : 'false');
        });
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              link.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    const menu = menuRef.current;
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        if (menu.matches(':popover-open')) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if closed
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isWide ? ' is-wide' : ''}${isScrolled ? ' is-scrolled' : ''}`}
    >
      <div ref={innerRef} className="header-inner">
        <a className="brand-link" href="#top" aria-label={`${PROFILE.name} home`}>
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
          <span className="brand-role">Data Analyst</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
          >
            <Menu size={18} aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu" popover="auto">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={handleNavClick}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-resume-item">
              <a
                className="nav-resume-link"
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                onClick={handleNavClick}
              >
                <Download size={15} aria-hidden="true" />
                <span>Resume</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
