import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, services, site } from '../content';
import {
  computeHoverCardPosition,
  formatFocalPosition,
  formatProjectCount,
  formatProjectMetaLine,
  getCountdownBeat,
  getDemoLoadDurationMs,
  getEmbedUrl,
  getExternalWatchUrl,
  getMediaSrcSet,
  getNextProject,
  getProjectBySlug,
  getProjectLeadImage,
  getPublishedProjects,
  getShowreelPlaybackQueue,
  getTapPeekLabel,
  hasProjectMedia,
  isPreviewLoadingQueryActive,
  nextStageOnMediaReady,
  nextStageOnSlowTimeout,
  resolveInitialFrameStage,
  sliceTypedHeadline,
  splitTitleAccent,
  toggleTouchServiceNumber,
} from './programme';

test('getPublishedProjects returns all 4 published portfolio projects', () => {
  const published = getPublishedProjects(projects);
  assert.equal(published.length, 4);
  assert.equal(
    published.some((p) => p.slug === 'short-form'),
    false,
  );
});

test('formatProjectCount spells out published count cleanly', () => {
  assert.equal(formatProjectCount(1), 'One project');
  assert.equal(formatProjectCount(4), 'Four projects');
  assert.equal(formatProjectCount(5), 'Five projects');
});

test('getProjectBySlug finds published projects and hides unpublished ones', () => {
  assert.equal(
    getProjectBySlug(projects, 'salome-hope-foundation')?.number,
    '02',
  );
  assert.equal(getProjectBySlug(projects, 'short-form'), undefined);
  assert.equal(getProjectBySlug(projects, 'nonexistent'), undefined);
});

test('getNextProject advances through published entries and wraps around', () => {
  assert.equal(
    getNextProject(projects, 'bowen-university-report-film-2026')?.slug,
    'salome-hope-foundation',
  );
  assert.equal(
    getNextProject(projects, 'a-level-programme-photography')?.slug,
    'bowen-university-report-film-2026',
  );
});

test('published projects, showreel, portrait, role, phone, and clean Instagram CTA are wired cleanly', () => {
  assert.equal(site.role, 'Video producer & editor');
  assert.equal(site.phoneDisplay, '+234 913 503 3564');
  assert.equal(site.whatsappUrl, 'https://wa.me/2349135033564');
  assert.equal(site.homeImage?.src, '/media/hero-bg-1600.webp');
  assert.equal(site.homeImage?.src800, '/media/hero-bg-800.webp');
  assert.ok(site.homeImage?.blurSrc?.startsWith('data:image/webp;base64,'));
  assert.equal(site.portrait?.src, '/media/about-bg-800.webp');
  assert.equal(site.portrait?.src800, '/media/about-bg-800.webp');
  assert.equal(site.showreel?.src, '/media/showreel.mp4');
  assert.equal(site.showreel?.poster.src, '/media/showreel-poster-frame.jpg');
  assert.equal(site.showreel?.isFiller, false);
  assert.equal(site.profiles[0]?.url, 'https://www.instagram.com/the_african_creative');
  assert.equal(site.profiles.some((p) => p.url.includes('lqvp')), false);

  for (const project of getPublishedProjects(projects)) {
    assert.equal(hasProjectMedia(project), true);
    assert.ok(getProjectLeadImage(project)?.src);
  }
  const alevel = getProjectBySlug(projects, 'a-level-programme-photography');
  assert.ok(alevel);
  assert.equal(alevel.title, 'A-Level Programme Coverage');
  assert.equal(alevel.lead?.src, '/media/project-04-alevel-1-1600.webp');
  assert.equal(alevel.lead?.src800, '/media/project-04-alevel-1-800.webp');
  assert.ok(alevel.lead?.blurSrc?.startsWith('data:image/webp;base64,'));
  assert.equal(alevel.lead?.isFiller, false);
  assert.deepEqual(
    alevel.gallery.map((img) => img.src),
    [
      '/media/project-04-alevel-1-1600.webp',
      '/media/project-04-alevel-2-1600.webp',
      '/media/project-04-alevel-3-1600.webp',
      '/media/project-04-alevel-4-1600.webp',
    ],
  );
  assert.ok(alevel.gallery.every((img) => img.isFiller === false && Boolean(img.src800) && Boolean(img.blurSrc)));

  const report = getProjectBySlug(projects, 'bowen-university-report-film-2026');
  assert.equal(report?.title, '2026 Report Film');
  assert.equal(report?.client, 'Bowen University');
  assert.equal(report?.film?.provider, 'youtube');
  assert.equal(report?.film?.id, 'G456wPGoCog');

  const salome = getProjectBySlug(projects, 'salome-hope-foundation');
  assert.equal(salome?.title, 'Salome Hope Foundation');
  assert.equal(salome?.film?.provider, 'file');
  assert.equal(salome?.film?.src, '/media/project-02-salome.mp4');
  assert.equal(salome?.film?.isFiller, false);
  assert.equal(salome?.lead?.src, '/media/service-03-nonprofit-800.webp');
  assert.equal(salome?.film?.poster?.src, '/media/service-03-nonprofit-800.webp');
  assert.equal(salome?.lead?.isFiller, false);

  const choir = getProjectBySlug(projects, 'bowen-university-choir-concert');
  assert.equal(choir?.title, 'Choir Concert Film');
  assert.equal(choir?.film?.provider, 'youtube');
  assert.equal(choir?.film?.id, 'ilx8pav7ERM');
  assert.equal(choir?.externalUrl, 'https://youtu.be/ilx8pav7ERM');
  assert.deepEqual(
    choir?.clips.map((c) => c.id),
    ['3V-TvUrsHmA', 'JNrnv2dac74'],
  );

  for (const project of getPublishedProjects(projects)) {
    assert.ok(project.contribution.length > 0);
  }
});

test('formatFocalPosition converts normalized focal point to CSS percentages', () => {
  assert.equal(formatFocalPosition(undefined), '50% 50%');
  assert.equal(formatFocalPosition({ x: 0.5, y: 0.4 }), '50% 40%');
  assert.equal(formatFocalPosition({ x: 1.5, y: -0.2 }), '100% 0%');
});

test('getEmbedUrl and getExternalWatchUrl generate YouTube, Vimeo, and watch URLs cleanly', () => {
  const poster = { src: '/poster.jpg', alt: 'Poster', width: 1600, height: 900 };
  assert.equal(
    getEmbedUrl({ provider: 'youtube', id: 'abc123', poster }),
    'https://www.youtube.com/embed/abc123?autoplay=1&rel=0&playsinline=1',
  );
  assert.equal(
    getExternalWatchUrl({ provider: 'youtube', id: 'abc123', poster }),
    'https://youtu.be/abc123',
  );
  assert.equal(
    getEmbedUrl({ provider: 'vimeo', id: '987654', poster }),
    'https://player.vimeo.com/video/987654?autoplay=1',
  );
  assert.equal(
    getExternalWatchUrl({ provider: 'vimeo', id: '987654', poster }),
    'https://vimeo.com/987654',
  );
  assert.equal(
    getEmbedUrl({ provider: 'file', src: '/video.mp4', poster }),
    null,
  );
  assert.equal(
    getExternalWatchUrl({ provider: 'file', src: '/video.mp4', poster }),
    null,
  );
});

test('formatProjectMetaLine moves client credit below work-first titles without repeating matching titles', () => {
  const report = getProjectBySlug(projects, 'bowen-university-report-film-2026')!;
  const salome = getProjectBySlug(projects, 'salome-hope-foundation')!;
  assert.equal(formatProjectMetaLine(report), 'Producer · Bowen University · 2026');
  assert.equal(formatProjectMetaLine(salome), 'Video editor and content manager · Since February 2026');
});

test('splitTitleAccent balances title into two lines and highlights trailing word', () => {
  assert.deepEqual(splitTitleAccent('2026 Report Film'), {
    line1: '2026 Report',
    line2Prefix: '',
    accent: 'Film',
  });
  assert.deepEqual(splitTitleAccent('Bowen University Choir Concert'), {
    line1: 'Bowen University',
    line2Prefix: 'Choir',
    accent: 'Concert',
  });
  assert.deepEqual(splitTitleAccent('Solo'), {
    line1: 'Solo',
    line2Prefix: '',
    accent: '',
  });
});

test('sliceTypedHeadline progresses cleanly across prefix, space, and accent', () => {
  const prefix = 'Have a film to';
  const accent = 'document?';

  const start = sliceTypedHeadline(prefix, accent, 0);
  assert.equal(start.typedPrefix, '');
  assert.equal(start.hasSpace, false);
  assert.equal(start.typedAccent, '');
  assert.equal(start.isComplete, false);

  const midPrefix = sliceTypedHeadline(prefix, accent, 6);
  assert.equal(midPrefix.typedPrefix, 'Have a');
  assert.equal(midPrefix.hasSpace, false);
  assert.equal(midPrefix.typedAccent, '');

  const onSpace = sliceTypedHeadline(prefix, accent, prefix.length + 1);
  assert.equal(onSpace.typedPrefix, prefix);
  assert.equal(onSpace.hasSpace, true);
  assert.equal(onSpace.typedAccent, '');
  assert.equal(onSpace.isComplete, false);

  const midAccent = sliceTypedHeadline(prefix, accent, prefix.length + 4);
  assert.equal(midAccent.typedPrefix, prefix);
  assert.equal(midAccent.hasSpace, true);
  assert.equal(midAccent.typedAccent, 'doc');
  assert.equal(midAccent.isComplete, false);

  const done = sliceTypedHeadline(prefix, accent, 999);
  assert.equal(done.typedPrefix, prefix);
  assert.equal(done.hasSpace, true);
  assert.equal(done.typedAccent, accent);
  assert.equal(done.isComplete, true);
});

test('services carry exact captions, stickers, and previews for What I make hover cards', () => {
  assert.deepEqual(
    services.map((s) => ({
      title: s.title,
      caption: s.caption,
      sticker: s.sticker,
      src: s.preview.src,
      videoSrc: s.previewVideo?.src,
      videoDuration: s.previewVideo?.durationSeconds,
    })),
    [
      {
        title: 'Institutional and report films',
        caption: 'a whole year of work, up on the big screen',
        sticker: 'scripted!',
        src: '/media/service-01-report-800.webp',
        videoSrc: undefined,
        videoDuration: undefined,
      },
      {
        title: 'Event and concert production',
        caption: 'lights up, choir on, cameras rolling',
        sticker: 'live!',
        src: '/media/service-02-concert-800.webp',
        videoSrc: undefined,
        videoDuration: undefined,
      },
      {
        title: 'Nonprofit programme stories',
        caption: 'out in the community, telling it straight',
        sticker: 'with heart',
        src: '/media/service-03-nonprofit-800.webp',
        videoSrc: undefined,
        videoDuration: undefined,
      },
      {
        title: 'Short-form social video',
        caption: 'shot vertical, cut for the scroll',
        sticker: '5 sec clip',
        src: '/media/service-04-social-800.webp',
        videoSrc: '/media/service-04-social-clip.mp4',
        videoDuration: 5,
      },
      {
        title: 'Event photography',
        caption: 'flash! edited and delivered on deadline',
        sticker: 'click',
        src: '/media/service-05-photography-800.webp',
        videoSrc: undefined,
        videoDuration: undefined,
      },
    ],
  );
});

test('computeHoverCardPosition flips left and clamps cleanly inside viewport edges', () => {
  const rightSide = computeHoverCardPosition(400, 450, 1440, 900);
  assert.equal(rightSide.x, 424);
  assert.ok(rightSide.y >= 16 && rightSide.y <= 900 - 272 - 16);

  const nearRightEdge = computeHoverCardPosition(1360, 450, 1440, 900);
  assert.equal(nearRightEdge.x, 1360 - 268 - 24);

  const nearTopBottom = computeHoverCardPosition(200, 10, 1440, 900);
  assert.equal(nearTopBottom.y, 16);

  const nearBottom = computeHoverCardPosition(200, 895, 1440, 900);
  assert.equal(nearBottom.y, 900 - 272 - 16);
});

test('SelectedWorkFrame state machine transitions cleanly for fast, slow, demo, and reduced-motion loads', () => {
  assert.equal(
    resolveInitialFrameStage({
      isFiller: false,
      isDemoMode: false,
      reducedMotion: false,
      alreadyComplete: true,
    }),
    'reveal',
  );
  assert.equal(
    resolveInitialFrameStage({
      isFiller: false,
      isDemoMode: false,
      reducedMotion: true,
      alreadyComplete: true,
    }),
    'done',
  );
  assert.equal(nextStageOnSlowTimeout('waiting', false), 'slow');
  assert.equal(nextStageOnSlowTimeout('waiting', true), 'waiting');
  assert.equal(nextStageOnMediaReady('waiting', false), 'reveal');
  assert.equal(nextStageOnMediaReady('slow', false), 'reveal');
  assert.equal(nextStageOnMediaReady('waiting', true), 'done');

  assert.equal(getCountdownBeat(0), 3);
  assert.equal(getCountdownBeat(1050), 2);
  assert.equal(getCountdownBeat(2100), 1);
  assert.equal(getCountdownBeat(3050), 3);

  assert.equal(getDemoLoadDurationMs(0), 2700);
  assert.equal(getDemoLoadDurationMs(1), 3200);
  assert.equal(getDemoLoadDurationMs(2), 3700);
  assert.equal(getDemoLoadDurationMs(3), 4200);
});

test('isPreviewLoadingQueryActive and getMediaSrcSet parse query params and image variants cleanly', () => {
  assert.equal(isPreviewLoadingQueryActive('?previewLoading=1', ''), true);
  assert.equal(isPreviewLoadingQueryActive('', '#/?previewLoading=true'), true);
  assert.equal(isPreviewLoadingQueryActive('', '#/'), false);

  assert.equal(getMediaSrcSet(site.homeImage), '/media/hero-bg-800.webp 800w, /media/hero-bg-1600.webp 1600w');
  assert.equal(getMediaSrcSet(site.portrait), '/media/about-bg-800.webp 800w');
  assert.equal(getMediaSrcSet(projects[0].lead), undefined);
});

test('The African Creative studio mark, footage-first showreel queue, and film-frame og:image are configured cleanly', () => {
  assert.equal(site.studio.name, 'The African Creative');
  assert.equal(site.studio.creditPrefix, 'A production of');
  assert.equal(site.studio.markSrc, '/media/studio-logo-mark.png');
  assert.equal(site.studio.ident.src, '/media/studio-ident.mp4');
  assert.equal(site.studio.ident.posterSrc, '/media/studio-ident-poster.webp');
  assert.equal(site.seo.ogImage, '/media/og-share.jpg');

  assert.deepEqual(getShowreelPlaybackQueue(true, true), ['reel', 'ident']);
  assert.deepEqual(getShowreelPlaybackQueue(true, false), ['ident']);
  assert.deepEqual(getShowreelPlaybackQueue(false, true), ['reel']);
});

test('touch service card toggle opens, switches, closes, and updates handwritten prompt', () => {
  assert.equal(toggleTouchServiceNumber(null, '01'), '01');
  assert.equal(toggleTouchServiceNumber('01', '01'), null);
  assert.equal(toggleTouchServiceNumber('01', '04'), '04');

  assert.equal(getTapPeekLabel(false), 'tap to peek');
  assert.equal(getTapPeekLabel(true), 'tap to close');
});

