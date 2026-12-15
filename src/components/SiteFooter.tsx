import { useEffect, useRef, useState } from 'react';
import { Instagram } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { site, uiCopy } from '../content';
import { sliceTypedHeadline } from '../utils/programme';
import { Arrow } from './Arrow';
import { CrossingCircles } from './CrossingCircles';
import { CINEMA_EASE } from './Unveil';

type SiteFooterProps = {
  showContact?: boolean;
};

export function SiteFooter({ showContact = false }: SiteFooterProps) {
  const contactRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(contactRef, { once: true, amount: 0.18 });
  const shouldReduceMotion = useReducedMotion();

  const prefix = uiCopy.contactHeadingPrefix;
  const accent = uiCopy.contactHeadingAccent;
  const { totalLength } = sliceTypedHeadline(prefix, accent, 0);

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!showContact) return;
    if (shouldReduceMotion) {
      setTypedCount(totalLength);
      return;
    }
    if (!isInView || typedCount >= totalLength) return;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 1, totalLength));
    }, 38);

    return () => window.clearTimeout(timer);
  }, [showContact, shouldReduceMotion, isInView, typedCount, totalLength]);

  const effectiveCount = shouldReduceMotion ? totalLength : typedCount;
  const { typedPrefix, hasSpace, typedAccent, isComplete } = sliceTypedHeadline(
    prefix,
    accent,
    effectiveCount,
  );
  const fullHeadingText = `${prefix} ${accent}`;

  return (
    <>
      {showContact && (
        <section
          ref={contactRef}
          id="contact"
          aria-labelledby="contact-h"
          className="jx-contact jx-surface-bright"
        >
          <CrossingCircles sectionRef={contactRef} />
          <div className="jx-contact__inner">
            <motion.h2
              id="contact-h"
              aria-label={fullHeadingText}
              className="jx-contact__h2 jx-contact__h2-wrap"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 28, rotate: -1.4 }
              }
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.65, ease: CINEMA_EASE }
              }
            >
              <span aria-hidden="true" className="jx-contact__h2-ghost">
                {prefix}{' '}
                <span className="jx-contact__serif">{accent}</span>
              </span>
              <span aria-hidden="true" className="jx-contact__h2-live">
                {typedPrefix}
                {hasSpace ? ' ' : ''}
                {typedAccent && (
                  <span className="jx-contact__serif">{typedAccent}</span>
                )}
                {!isComplete && (
                  <span className="jx-typing-cursor" aria-hidden="true" />
                )}
              </span>
            </motion.h2>

            <motion.div
              className="jx-contact__follow"
              initial={false}
              animate={
                isComplete
                  ? { opacity: 1, y: 0, pointerEvents: 'auto' as const }
                  : { opacity: 0, y: 18, pointerEvents: 'none' as const }
              }
              transition={{ duration: 0.45, ease: CINEMA_EASE }}
            >
              <div className="jx-contact__cta-row">
                <motion.div
                  animate={
                    isComplete && !shouldReduceMotion
                      ? { y: [0, -10, 0, -5, 0] }
                      : { y: 0 }
                  }
                  transition={{
                    duration: 1.25,
                    delay: 0.2,
                    repeat: Infinity,
                    repeatDelay: 0.75,
                    ease: 'easeInOut',
                  }}
                >
                  <a href={`mailto:${site.email}`} className="btn btn--dark">
                    <span>{uiCopy.contactButton}</span>
                    <Arrow />
                  </a>
                </motion.div>
                {site.profiles.map((profile) => (
                  <a
                    key={profile.url}
                    href={profile.url}
                    className="btn btn--outline-dark"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={18} aria-hidden="true" />
                    <span>{profile.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
                <p className="jx-contact__email">{site.email}</p>
              </div>
              <p className="jx-contact__location">{site.location}</p>
            </motion.div>
          </div>
        </section>
      )}

      <footer className="jx-footer">
        <div className="jx-footer__inner">
          <span className="jx-footer__name">{site.name.toUpperCase()}</span>
          <span className="jx-footer__studio">
            <span>{site.studio.creditPrefix}</span>
            <img
              src={site.studio.markSrc}
              alt=""
              aria-hidden="true"
              width={22}
              height={22}
              className="jx-footer__logo"
            />
            <strong>{site.studio.name}</strong>
          </span>
          <span className="jx-footer__year">{uiCopy.copyrightYear}</span>
        </div>
      </footer>
    </>
  );
}
