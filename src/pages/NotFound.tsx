import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { site, uiCopy } from '../content';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SkipLink } from '../components/SkipLink';
import { clearSavedHomeScroll, updateDocumentMeta } from '../utils/scroll';

export function NotFound() {
  useEffect(() => {
    updateDocumentMeta(
      `${uiCopy.notFound.title} · ${site.name}`,
      site.seo.description,
    );
  }, []);

  return (
    <div className="jx">
      <SkipLink />
      <SiteHeader />

      <main id="content" tabIndex={-1} className="jx-main">
        <section className="jx-not-found">
          <h1 className="jx-not-found__h1">{uiCopy.notFound.title}</h1>
          <p className="jx-not-found__body">{uiCopy.notFound.description}</p>
          <Link
            to="/"
            className="btn btn--yellow"
            onClick={clearSavedHomeScroll}
          >
            ← {uiCopy.notFound.backLabel}
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
