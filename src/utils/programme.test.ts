import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, services, site } from '../content';
import {
  computeHoverCardPosition,
  formatFocalPosition,
  formatProjectCount,
  getEmbedUrl,
  getNextProject,
  getProjectBySlug,
  getProjectLeadImage,
  getPublishedProjects,
  hasProjectMedia,
  sliceTypedHeadline,
  splitTitleAccent,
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

test('published projects, showreel, portrait, and Instagram CTA are wired cleanly', () => {
  assert.ok(site.portrait?.src);
  assert.ok(site.showreel?.src);
  assert.ok(
    site.profiles.some((profile) =>
      profile.url.includes('instagram.com/the_african_creative'),
    ),
  );
  for (const project of getPublishedProjects(projects)) {
    assert.equal(hasProjectMedia(project), true);
    assert.ok(getProjectLeadImage(project)?.src);
  }
  const alevel = getProjectBySlug(projects, 'a-level-programme-photography');
  assert.ok(alevel);
  assert.equal(alevel.lead?.src, '/media/project-04-alevel-1.jpg');
  assert.equal(alevel.lead?.isFiller, false);
  assert.deepEqual(
    alevel.gallery.map((img) => img.src),
    [
      '/media/project-04-alevel-1.jpg',
      '/media/project-04-alevel-2.jpg',
      '/media/project-04-alevel-3.jpg',
      '/media/project-04-alevel-4.jpg',
    ],
  );
  assert.ok(alevel.gallery.every((img) => img.isFiller === false));

  const report = getProjectBySlug(projects, 'bowen-university-report-film-2026');
  assert.equal(report?.film?.provider, 'youtube');
  assert.equal(report?.film?.id, 'G456wPGoCog');

  const choir = getProjectBySlug(projects, 'bowen-university-choir-concert');
  assert.equal(choir?.film?.provider, 'youtube');
  assert.equal(choir?.film?.id, 'JNrnv2dac74');
  assert.deepEqual(
    choir?.clips.map((c) => c.id),
    ['ilx8pav7ERM', '3V-TvUrsHmA'],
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

test('getEmbedUrl generates privacy-enhanced YouTube and Vimeo URLs', () => {
  const poster = { src: '/poster.jpg', alt: 'Poster', width: 1600, height: 900 };
  assert.equal(
    getEmbedUrl({ provider: 'youtube', id: 'abc123', poster }),
    'https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0',
  );
  assert.equal(
    getEmbedUrl({ provider: 'vimeo', id: '987654', poster }),
    'https://player.vimeo.com/video/987654?autoplay=1',
  );
  assert.equal(
    getEmbedUrl({ provider: 'file', src: '/video.mp4', poster }),
    null,
  );
});

test('splitTitleAccent balances title into two lines and highlights trailing word', () => {
  assert.deepEqual(splitTitleAccent('Bowen University Report Video 2026'), {
    line1: 'Bowen University Report',
    line2Prefix: 'Video',
    accent: '2026',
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
    })),
    [
      {
        title: 'Institutional and report films',
        caption: 'a whole year of work, up on the big screen',
        sticker: 'scripted!',
        src: '/media/service-01-report.svg',
      },
      {
        title: 'Event and concert production',
        caption: 'lights up, choir on, cameras rolling',
        sticker: 'live!',
        src: '/media/service-02-concert.svg',
      },
      {
        title: 'Nonprofit programme stories',
        caption: 'out in the community, telling it straight',
        sticker: 'with heart',
        src: '/media/service-03-nonprofit.svg',
      },
      {
        title: 'Short-form social video',
        caption: 'shot vertical, cut for the scroll',
        sticker: '9:16',
        src: '/media/service-04-social.svg',
      },
      {
        title: 'Event photography',
        caption: 'flash! edited and delivered on deadline',
        sticker: 'click',
        src: '/media/service-05-photography.svg',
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
