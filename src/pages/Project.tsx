import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { projects, site, uiCopy } from '../content';
import { FilmPlayer } from '../components/FilmPlayer';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SkipLink } from '../components/SkipLink';
import {
  CINEMA_EASE,
  HeadingSlide,
  ShutterReveal,
  Unveil,
  VIEWPORT_ONCE,
  lineMaskItem,
  sequenceContainer,
  sequenceItem,
} from '../components/Unveil';
import {
  formatFocalPosition,
  getMediaSrcSet,
  getNextProject,
  getProjectBySlug,
  splitTitleAccent,
} from '../utils/programme';
import { clearSavedHomeScroll, updateDocumentMeta } from '../utils/scroll';
import { NotFound } from './NotFound';

export function Project() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(projects, slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      updateDocumentMeta(`${project.title} · ${site.name}`, project.summary);
    }
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const nextProject = getNextProject(projects, project.slug);
  const { line1, line2Prefix, accent } = splitTitleAccent(project.title);

  return (
    <div key={project.slug} className="jx">
      <SkipLink />
      <SiteHeader />

      <main id="content" tabIndex={-1} className="jx-main">
        {/* PROJECT HERO */}
        <section aria-labelledby="pt" className="jx-proj-hero">
          <div
            aria-hidden="true"
            className="blob1 jx-proj-hero__blob"
            style={{ background: project.palette.bg }}
          />
          <motion.div
            className="jx-proj-hero__inner"
            variants={sequenceContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p className="jx-proj-hero__meta" variants={sequenceItem}>
              <span
                className="jx-proj-hero__num"
                style={{ background: project.palette.bg }}
              >
                {project.number}
              </span>
              <span>
                {project.role} · {project.year} · {project.client}
              </span>
            </motion.p>
            <h1 id="pt" className="jx-proj-hero__h1">
              <span className="jx-hero__line">
                <motion.span
                  className="jx-hero__line-inner"
                  variants={lineMaskItem}
                >
                  {line1}
                </motion.span>
              </span>
              {(line2Prefix || accent) && (
                <span className="jx-hero__line">
                  <motion.span
                    className="jx-hero__line-inner"
                    variants={lineMaskItem}
                  >
                    {line2Prefix ? `${line2Prefix} ` : ''}
                    <span style={{ color: '#E8FF3A' }}>{accent}</span>
                  </motion.span>
                </span>
              )}
            </h1>
          </motion.div>
        </section>

        {/* FILM OR LEAD STILL BAND */}
        {(project.film || project.lead) && (
          <section aria-label="Film and lead frame" className="jx-proj-film-band">
            <div className="jx-container">
              <ShutterReveal>
                {project.film ? (
                  <FilmPlayer
                    film={project.film}
                    title={project.title}
                    palette={project.palette}
                    slotLabel={project.filmSlotLabel}
                    priority
                  />
                ) : project.lead ? (
                  <div
                    className="jx-proj-player-btn"
                    style={{ background: project.palette.bg }}
                  >
                    <img
                      src={project.lead.src}
                      srcSet={getMediaSrcSet(project.lead)}
                      sizes={getMediaSrcSet(project.lead) ? '(max-width: 760px) 92vw, 1280px' : undefined}
                      alt={project.lead.alt}
                      width={project.lead.width}
                      height={project.lead.height}
                      fetchPriority="high"
                      decoding="async"
                      style={{ objectPosition: formatFocalPosition(project.lead.focal) }}
                    />
                    {project.lead.isFiller && (
                      <span className="proj__slot-chip">
                        [ {project.slotLabel} ]
                      </span>
                    )}
                  </div>
                ) : null}
              </ShutterReveal>
            </div>
          </section>
        )}

        {/* PROJECT DETAILS */}
        <section aria-label="Project details" className="jx-proj-details">
          <Unveil className="jx-detail-row">
            <HeadingSlide>
              <h2 className="jx-detail-row__label" style={{ color: '#FF5A1F' }}>
                {uiCopy.projectLabels.brief}
              </h2>
            </HeadingSlide>
            <p className="jx-detail-row__serif">{project.brief}</p>
          </Unveil>

          <Unveil className="jx-detail-row">
            <HeadingSlide>
              <h2 className="jx-detail-row__label" style={{ color: '#FF2D87' }}>
                {uiCopy.projectLabels.contribution}
              </h2>
            </HeadingSlide>
            <ul className="jx-did-list">
              {project.contribution.map((item, idx) => (
                <li key={item} className="did">
                  <span className="did__num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Unveil>

          <Unveil className="jx-detail-row">
            <HeadingSlide>
              <h2 className="jx-detail-row__label" style={{ color: '#E8FF3A' }}>
                {uiCopy.projectLabels.deliverable}
              </h2>
            </HeadingSlide>
            <p className="jx-detail-row__body">{project.deliverable}</p>
          </Unveil>

          {project.clips.length > 0 && (
            <Unveil className="jx-proj-gallery">
              <HeadingSlide>
                <h2 className="jx-detail-row__label" style={{ color: '#FF2D87' }}>
                  {uiCopy.projectLabels.clips}
                </h2>
              </HeadingSlide>
              <div className="jx-proj-clips__grid">
                {project.clips.map((clip, idx) => (
                  <div
                    key={clip.id ?? clip.src ?? idx}
                    className="jx-proj-clips__card"
                  >
                    <FilmPlayer
                      film={clip}
                      title={clip.title ?? `${project.title} · Video ${idx + 2}`}
                      palette={project.palette}
                    />
                    {clip.title && (
                      <p className="jx-proj-gallery__cap">{clip.title}</p>
                    )}
                  </div>
                ))}
              </div>
            </Unveil>
          )}

          {project.gallery.length > 0 && (
            <Unveil className="jx-proj-gallery">
              <HeadingSlide>
                <h2 className="jx-detail-row__label" style={{ color: '#00D1B2' }}>
                  {uiCopy.projectLabels.gallery}
                </h2>
              </HeadingSlide>
              <div className="jx-proj-gallery__grid">
                {project.gallery.map((image) => (
                  <figure
                    key={image.src}
                    className="jx-proj-gallery__card"
                  >
                    <div className="jx-proj-gallery__frame">
                      <img
                        src={image.src}
                        srcSet={getMediaSrcSet(image)}
                        sizes={getMediaSrcSet(image) ? '(max-width: 760px) 92vw, 640px' : undefined}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: formatFocalPosition(image.focal) }}
                      />
                    </div>
                    <figcaption className="jx-proj-gallery__cap">
                      {image.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Unveil>
          )}

          {project.credits.length > 0 && (
            <Unveil className="jx-detail-row">
              <HeadingSlide>
                <h2 className="jx-detail-row__label" style={{ color: '#CFC6BC' }}>
                  {uiCopy.projectLabels.credits}
                </h2>
              </HeadingSlide>
              <ul className="jx-did-list">
                {project.credits.map((credit) => (
                  <li
                    key={`${credit.role}-${credit.name}`}
                    className="did"
                  >
                    <span className="did__num">{credit.role}</span>
                    <span>{credit.name}</span>
                  </li>
                ))}
              </ul>
            </Unveil>
          )}

          {project.externalUrl && (
            <Unveil className="jx-detail-row">
              <HeadingSlide>
                <h2 className="jx-detail-row__label" style={{ color: '#E8FF3A' }}>
                  {uiCopy.projectLabels.externalLink}
                </h2>
              </HeadingSlide>
              <div>
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <span>{uiCopy.projectLabels.watchOnYouTube}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Unveil>
          )}
        </section>

        {/* YELLOW PROCESS TICKER */}
        <motion.div
          aria-hidden="true"
          className="jx-proj-ticker"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: CINEMA_EASE }}
        >
          <div className="marq--fast jx-proj-ticker__track">
            {[0, 1].map((dup) =>
              uiCopy.projectTickers.map((word) => (
                <span key={`${dup}-${word}`} style={{ display: 'inline-flex', gap: '32px' }}>
                  <span>{word}</span>
                  <span>/</span>
                </span>
              )),
            )}
          </div>
        </motion.div>

        {/* PROJECT NAVIGATION */}
        <Unveil>
          <nav aria-label="Project navigation" className="jx-proj-nav">
            <Link
              to="/"
              className="navl jx-proj-nav__back"
              onClick={clearSavedHomeScroll}
            >
              ← {uiCopy.projectLabels.allWork}
            </Link>

            {nextProject && (
              <Link to={`/work/${nextProject.slug}`} className="nxt">
                <span className="nxt__eyebrow">
                  {uiCopy.projectLabels.nextProjectPrefix} · {nextProject.number}
                </span>
                <span className="nxt__title">
                  {nextProject.title}{' '}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            )}
          </nav>
        </Unveil>
      </main>

      <SiteFooter />
    </div>
  );
}
