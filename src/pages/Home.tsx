import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  about,
  process,
  projects,
  site,
  uiCopy,
} from '../content';
import { Arrow } from '../components/Arrow';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SkipLink } from '../components/SkipLink';
import { WhatIMake } from '../components/WhatIMake';
import {
  CINEMA_EASE,
  ShutterReveal,
  Unveil,
  VIEWPORT_ONCE,
  sequenceContainer,
  sequenceItem,
} from '../components/Unveil';
import {
  formatFocalPosition,
  formatProjectCount,
  getProjectLeadImage,
  getPublishedProjects,
} from '../utils/programme';
import {
  consumeHomeScrollPosition,
  saveHomeScrollPosition,
  updateDocumentMeta,
} from '../utils/scroll';

type HomeLocationState = {
  scrollTo?: string;
} | null;

export function Home() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [showreelPlaying, setShowreelPlaying] = useState(false);
  const [watchPhase, setWatchPhase] = useState<'hidden' | 'bent' | 'settled'>(
    () => (shouldReduceMotion ? 'settled' : 'hidden'),
  );

  const publishedProjects = getPublishedProjects(projects);
  const projectCountPadded = String(publishedProjects.length).padStart(2, '0');

  useEffect(() => {
    if (shouldReduceMotion) {
      setWatchPhase('settled');
      return;
    }

    const bentTimer = window.setTimeout(() => {
      setWatchPhase('bent');
    }, 1550);

    const settleTimer = window.setTimeout(() => {
      setWatchPhase('settled');
    }, 2850);

    return () => {
      window.clearTimeout(bentTimer);
      window.clearTimeout(settleTimer);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    updateDocumentMeta(site.seo.title, site.seo.description);

    const state = location.state as HomeLocationState;
    if (state?.scrollTo) {
      const targetEl = document.getElementById(state.scrollTo);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView();
        });
      }
      return;
    }

    const savedScroll = consumeHomeScrollPosition();
    if (savedScroll !== null) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: savedScroll, behavior: 'auto' });
      });
    }
  }, [location.state]);

  const handleScrollTo = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView();
    }
  };

  const handlePlayShowreel = () => {
    setShowreelPlaying(true);
    const el = document.getElementById('showreel');
    if (el) {
      el.scrollIntoView();
    }
  };

  return (
    <div className="jx">
      <SkipLink />

      <main id="content" tabIndex={-1} className="jx-main">
        {/* HERO — Photo unveils first, text appears on image, CTA bounces, Watch showreel bends then straightens */}
        <section id="top" aria-label="Introduction" className="jx-hero">
          <SiteHeader overlay />

          <div aria-hidden="true" className="jx-hero__stage">
            <motion.div
              className="jx-hero__backdrop"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, ease: CINEMA_EASE }}
            />
            {site.portrait && (
              <motion.div
                className="jx-hero__portrait-wrap"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.78, ease: CINEMA_EASE }}
              >
                <img
                  src={site.portrait.src}
                  alt=""
                  width={site.portrait.width}
                  height={site.portrait.height}
                  className="jx-hero__portrait-img"
                  style={{ objectPosition: formatFocalPosition(site.portrait.focal) }}
                  fetchPriority="high"
                  decoding="async"
                />
              </motion.div>
            )}
            <div className="jx-hero__glaze" />
            <div className="jx-hero__keylight" />
            <motion.div
              className="jx-hero__scrim"
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.85, ease: CINEMA_EASE }}
            />
          </div>

          <div className="jx-hero__inner">
            <div className="jx-hero__bottom">
              <div className="jx-hero__left">
                <motion.p
                  className="jx-kicker"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.98, ease: CINEMA_EASE }}
                >
                  <span>{site.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{site.role}</span>
                </motion.p>

                <h1 className="jx-hero__h1">
                  <span className="jx-hero__line">
                    <motion.span
                      className="jx-hero__line-inner"
                      initial={{ y: '120%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.72, delay: 1.08, ease: CINEMA_EASE }}
                    >
                      Joshua
                    </motion.span>
                  </span>
                  <span className="jx-hero__line">
                    <motion.span
                      className="jx-hero__line-inner"
                      initial={{ y: '120%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.72, delay: 1.2, ease: CINEMA_EASE }}
                    >
                      Ajeigbe<span className="jx-hero__accent">.</span>
                    </motion.span>
                  </span>
                </h1>
              </div>

              <div className="jx-hero__right">
                <motion.p
                  className="jx-hero__lead"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.58, delay: 1.36, ease: CINEMA_EASE }}
                >
                  {site.introPrefix} <em>{site.introEmphasis}</em>{' '}
                  {site.introSuffix}
                </motion.p>
                <div className="jx-hero__actions">
                  <motion.div
                    initial={{ opacity: 0, y: 18, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.56, ease: CINEMA_EASE }}
                  >
                    <motion.div
                      animate={{ y: [0, -9, 0, -4, 0] }}
                      transition={{
                        duration: 1.25,
                        delay: 2.0,
                        repeat: Infinity,
                        repeatDelay: 0.75,
                        ease: 'easeInOut',
                      }}
                    >
                      <a
                        href="#work"
                        className="btn btn--yellow"
                        onClick={(e) => handleScrollTo(e, 'work')}
                      >
                        <span>{uiCopy.heroPrimaryCta}</span>
                        <Arrow />
                      </a>
                    </motion.div>
                  </motion.div>

                  <motion.button
                    type="button"
                    className="jx-link-btn"
                    style={{ transformOrigin: 'left center' }}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, rotate: -13, skewX: -9, y: 14 }
                    }
                    animate={
                      watchPhase === 'hidden'
                        ? { opacity: 0, rotate: -13, skewX: -9, y: 14 }
                        : watchPhase === 'bent'
                          ? { opacity: 1, rotate: -12, skewX: -8, y: 4 }
                          : { opacity: 1, rotate: 0, skewX: 0, y: 0 }
                    }
                    transition={
                      watchPhase === 'bent'
                        ? { duration: 0.24, ease: CINEMA_EASE }
                        : { duration: 0.72, ease: CINEMA_EASE }
                    }
                    onClick={handlePlayShowreel}
                  >
                    <span>Watch showreel</span>
                    <span aria-hidden="true">↗</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SHOWREEL SLOT WITH SHUTTER UNVEIL */}
        <section id="showreel" aria-label="Showreel" className="jx-showreel-wrap">
          <ShutterReveal className="jx-showreel-box">
            {!showreelPlaying ? (
              <button
                type="button"
                className="jx-showreel-poster"
                aria-label="Play showreel preview"
                onClick={() => setShowreelPlaying(true)}
              >
                <img
                  src={site.showreel.poster.src}
                  alt={site.showreel.poster.alt}
                  width={site.showreel.poster.width}
                  height={site.showreel.poster.height}
                  className="jx-showreel-poster__img"
                />
                <span className="jx-rec-stamp flick" aria-hidden="true">
                  <span className="jx-rec-stamp__dot" />
                  <span>REC 00:00:00</span>
                </span>
                <span className="jx-showreel-poster__scrim">
                  <motion.span
                    className="jx-play-circle"
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.5, delay: 0.22, ease: CINEMA_EASE }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="#E8FF3A">
                      <path d="M7 4l13 8-13 8z" />
                    </svg>
                  </motion.span>
                  <span className="jx-showreel-title">{uiCopy.showreelHeading}</span>
                </span>
              </button>
            ) : (
              <div className="jx-video-active">
                <button
                  type="button"
                  className="jx-video-close"
                  onClick={() => setShowreelPlaying(false)}
                >
                  {uiCopy.projectLabels.closePlayerLabel}
                </button>
                <video
                  src={site.showreel.src}
                  poster={site.showreel.poster.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
            )}
          </ShutterReveal>
          {site.showreel.isFiller && (
            <Unveil delay={0.14} y={10}>
              <p className="jx-slot-caption">
                {uiCopy.showreelFillerPrompt}
              </p>
            </Unveil>
          )}
        </section>

        {/* SINGLE WORKFLOW RIBBON */}
        <motion.div
          aria-hidden="true"
          className="jx-ribbon"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: CINEMA_EASE }}
        >
          <div className="marq jx-ribbon__track">
            {[0, 1].map((dup) =>
              process.map((step) => (
                <span key={`${dup}-${step}`} className="jx-ribbon__item">
                  <span>{step}</span>
                  <span className="jx-ribbon__sep">/</span>
                </span>
              )),
            )}
          </div>
        </motion.div>

        {/* SELECTED WORK */}
        <section id="work" aria-labelledby="work-h" className="jx-work">
          <motion.div
            className="jx-work__head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: CINEMA_EASE }}
          >
            <h2 id="work-h" className="jx-work__h2">
              {uiCopy.selectedWorkHeading}{' '}
              <span className="jx-work__h2-serif">
                {uiCopy.selectedWorkAccent}
              </span>
            </h2>
            <p className="jx-work__count">
              <span className="jx-work__count-num">{projectCountPadded}</span>
              <span>{formatProjectCount(publishedProjects.length)}</span>
            </p>
          </motion.div>

          <div className="jx-work__list">
            {publishedProjects.map((project, index) => {
              const leadImage = getProjectLeadImage(project);
              const isReversed = index % 2 === 1;
              return (
                <motion.div
                  key={project.slug}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  variants={sequenceContainer}
                >
                  <Link
                    to={`/work/${project.slug}`}
                    onClick={saveHomeScrollPosition}
                    className={isReversed ? 'proj proj--reverse' : 'proj'}
                  >
                    <motion.div
                      className="proj__media-col"
                      variants={{
                        hidden: { opacity: 0, clipPath: 'inset(6% 0% 6% 0%)', scale: 1.03 },
                        visible: {
                          opacity: 1,
                          clipPath: 'inset(0% 0% 0% 0%)',
                          scale: 1,
                          transition: { duration: 0.72, ease: CINEMA_EASE },
                        },
                      }}
                    >
                      <div
                        className="frame"
                        style={{ background: project.palette.bg }}
                      >
                        {leadImage && (
                          <img
                            src={leadImage.src}
                            alt={leadImage.alt}
                            width={leadImage.width}
                            height={leadImage.height}
                            loading="lazy"
                            decoding="async"
                            className="proj__still"
                            style={{ objectPosition: formatFocalPosition(leadImage.focal) }}
                          />
                        )}
                        {leadImage?.isFiller && (
                          <span className="proj__slot-chip">
                            {project.slotLabel}
                          </span>
                        )}
                      </div>
                    </motion.div>

                    <motion.div
                      className="proj__info-col"
                      variants={sequenceContainer}
                    >
                      <motion.p className="proj__meta" variants={sequenceItem}>
                        <span
                          className="proj__meta-num"
                          style={{ background: project.palette.bg }}
                        >
                          {project.number}
                        </span>
                        <span>
                          {project.role} · {project.year}
                        </span>
                      </motion.p>
                      <motion.h3 className="ptitle" variants={sequenceItem}>
                        {project.title}
                      </motion.h3>
                      <motion.p className="proj__summary" variants={sequenceItem}>
                        {project.summary}
                      </motion.p>
                      <motion.span
                        className="proj__cta"
                        style={{ color: project.palette.bg }}
                        variants={sequenceItem}
                      >
                        {uiCopy.viewProjectLabel}{' '}
                        <span className="arrow" aria-hidden="true">
                          →
                        </span>
                      </motion.span>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {site.profiles[0] && (
            <Unveil delay={0.08} className="jx-work__more">
              <p className="jx-work__more-note">{uiCopy.moreWorkNote}</p>
              <a
                href={site.profiles[0].url}
                className="btn btn--outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={18} aria-hidden="true" />
                <span>{uiCopy.moreWorkCta}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </Unveil>
          )}
        </section>

        {/* WHAT I MAKE */}
        <WhatIMake />

        {/* ABOUT + JOSHUA'S PORTRAIT */}
        <section id="about" aria-labelledby="about-h" className="jx-about">
          <div className="jx-about__inner">
            <div className="jx-about__left">
              <Unveil>
                <h2 id="about-h" className="jx-about__h2">
                  {uiCopy.aboutHeading}
                </h2>
              </Unveil>

              <ShutterReveal delay={0.1} className="jx-portrait-frame">
                {site.portrait && (
                  <img
                    src={site.portrait.src}
                    alt={site.portrait.alt}
                    width={site.portrait.width}
                    height={site.portrait.height}
                    className="jx-portrait-frame__img"
                    style={{ objectPosition: formatFocalPosition(site.portrait.focal) }}
                  />
                )}
                {(!site.portrait || site.portrait.isFiller) && (
                  <span className="jx-portrait-frame__tag">
                    [ {uiCopy.portraitFillerPrompt} ]
                  </span>
                )}
              </ShutterReveal>
            </div>

            <motion.div
              className="jx-about__right"
              variants={sequenceContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <motion.p className="jx-about__lead" variants={sequenceItem}>
                {about.lead}
              </motion.p>
              {about.paragraphs.map((paragraph) => (
                <motion.p
                  key={paragraph}
                  className="jx-about__p"
                  variants={sequenceItem}
                >
                  {paragraph}
                </motion.p>
              ))}
              <motion.div
                className="jx-about__credentials"
                variants={sequenceItem}
              >
                {about.credentials.map((cred) => (
                  <span
                    key={cred.label}
                    className={
                      cred.tone === 'yellow'
                        ? 'jx-cred-block jx-cred-block--yellow'
                        : 'jx-cred-block jx-cred-block--dark'
                    }
                  >
                    {cred.label}
                  </span>
                ))}
              </motion.div>
              {site.cvUrl && (
                <motion.div variants={sequenceItem}>
                  <a
                    href={site.cvUrl}
                    className="btn btn--dark"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{uiCopy.downloadCvLabel}</span>
                    <Arrow />
                  </a>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter showContact />
    </div>
  );
}
