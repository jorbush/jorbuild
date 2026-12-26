export function getSourceLabel(sourceUrl: string, explicitLabel?: string): string {
  if (explicitLabel) {
    return explicitLabel;
  }

  try {
    const parsed = new URL(sourceUrl);
    if (parsed.hostname === 'github.com' || parsed.hostname === 'www.github.com') {
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (segments.length >= 2) {
        const [owner, repo, kind, _branch, ...rest] = segments;
        if ((kind === 'tree' || kind === 'blob') && rest.length > 0) {
          return `${owner}/${repo}/${rest.join('/')}`;
        }
        return `${owner}/${repo}`;
      }
    }

    return `${parsed.hostname}${parsed.pathname}`.replace(/\/$/, '');
  } catch {
    return sourceUrl;
  }
}
