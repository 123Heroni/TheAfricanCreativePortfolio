import { useEffect, useRef, useState } from 'react';
import { Check, Instagram, MessageCircle, Phone } from 'lucide-react';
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
            <div className="jx-contact__content">
              <p className="jx-availability-badge">
                <Check size={15} strokeWidth={3} aria-hidden="true" />
                <span>{uiCopy.availabilityBadge}</span>
              </p>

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
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: 0.12, ease: CINEMA_EASE }
                }
              >
                <ol className="jx-booking-steps" aria-label="How booking works">
                  {uiCopy.bookingSteps.map((step) => (
                    <li key={step.number} className="jx-booking-step">
                      <span className="jx-booking-step__num">{step.number}</span>
                      <div className="jx-booking-step__body">
                        <strong className="jx-booking-step__title">
                          {step.title}
                        </strong>
                        <p className="jx-booking-step__detail">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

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

                  <a
                    href={site.whatsappUrl}
                    className="btn btn--whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>{uiCopy.whatsappButton}</span>
                    <span aria-hidden="true">↗</span>
                  </a>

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
                </div>

                <div className="jx-contact__details">
                  <a href={site.phoneHref} className="jx-contact__phone">
                    <Phone size={16} aria-hidden="true" />
                    <span>
                      {uiCopy.phoneLabel} <strong>{site.phoneDisplay}</strong>
                    </span>
                  </a>
                  <span aria-hidden="true" className="jx-contact__sep">
                    ·
                  </span>
                  <a href={`mailto:${site.email}`} className="jx-contact__email">
                    {site.email}
                  </a>
                  <span aria-hidden="true" className="jx-contact__sep">
                    ·
                  </span>
                  <span className="jx-contact__location">{site.location}</span>
                </div>
              </motion.div>
            </div>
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
          {site.profiles[0] && (
            <a
              href={site.profiles[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="jx-footer__link"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>{site.profiles[0].label}</span>
            </a>
          )}
          <span className="jx-footer__year">{uiCopy.copyrightYear}</span>
        </div>
      </footer>
    </>
  );
}
