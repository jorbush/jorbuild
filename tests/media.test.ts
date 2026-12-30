import { describe, expect, it } from 'vitest';

import { formatMediaLabel, getYouTubeEmbedUrl, getYouTubeId } from '../src/lib/media';

describe('getYouTubeId', () => {
  it('extracts video ID from YouTube Shorts URLs', () => {
    expect(getYouTubeId('https://www.youtube.com/shorts/tncIkb8BemQ')).toBe('tncIkb8BemQ');
    expect(getYouTubeId('https://youtube.com/shorts/tncIkb8BemQ?feature=share')).toBe(
      'tncIkb8BemQ',
    );
  });

  it('extracts video ID from standard watch, youtu.be, and embed URLs', () => {
    expect(getYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(getYouTubeId('https://youtu.be/dQw4w9WgXcQ?t=12')).toBe('dQw4w9WgXcQ');
    expect(getYouTubeId('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('returns null for non-YouTube or invalid URLs', () => {
    expect(getYouTubeId('https://vimeo.com/123456789')).toBeNull();
    expect(getYouTubeId('not-a-url')).toBeNull();
    expect(getYouTubeId('https://youtube.com/shorts/')).toBeNull();
  });
});

describe('getYouTubeEmbedUrl', () => {
  it('builds a privacy-enhanced embed URL', () => {
    expect(getYouTubeEmbedUrl('https://www.youtube.com/shorts/tncIkb8BemQ')).toBe(
      'https://www.youtube-nocookie.com/embed/tncIkb8BemQ?rel=0&modestbranding=1',
    );
  });

  it('returns null when URL cannot be mapped to a YouTube ID', () => {
    expect(getYouTubeEmbedUrl('https://example.com/demo.mp4')).toBeNull();
  });
});

describe('formatMediaLabel', () => {
  it('formats singular and plural photo counts', () => {
    expect(formatMediaLabel(1, false)).toBe('1 photo');
    expect(formatMediaLabel(2, false)).toBe('2 photos');
  });

  it('appends video suffix when a demo video exists', () => {
    expect(formatMediaLabel(1, true)).toBe('1 photo · video');
    expect(formatMediaLabel(2, true)).toBe('2 photos · video');
    expect(formatMediaLabel(2, true, 'es')).toBe('2 fotos · vídeo');
    expect(formatMediaLabel(1, false, 'ca')).toBe('1 foto');
  });
});
