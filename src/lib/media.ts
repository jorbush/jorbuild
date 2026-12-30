import { DEFAULT_LOCALE, type Locale, getUiCopy } from '../i18n/ui';

export function getYouTubeId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return id && /^[A-Za-z0-9_-]{6,}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const watchId = parsed.searchParams.get('v');
      if (watchId && /^[A-Za-z0-9_-]{6,}$/.test(watchId)) {
        return watchId;
      }

      const match = parsed.pathname.match(/^\/(?:shorts|embed)\/([A-Za-z0-9_-]{6,})/);
      if (match?.[1]) {
        return match[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function getYouTubeEmbedUrl(rawUrl: string): string | null {
  const videoId = getYouTubeId(rawUrl);
  if (!videoId) {
    return null;
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function formatMediaLabel(
  photoCount: number,
  hasVideo: boolean,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const copy = getUiCopy(locale).card;
  const photoPart = photoCount === 1 ? copy.photoSingular : `${photoCount} ${copy.photoPlural}`;
  return hasVideo ? `${photoPart} · ${copy.videoSuffix}` : photoPart;
}
