import type { Source } from '#lib/types.ts';

export function parseLink(input: string): Source | null {

 	let url: URL;
	try {
		url = new URL(input.trim());
	} catch {
		return null;
	}

  const host = url.hostname.replace('www.', '');

 	if (host === 'youtube.com' || host === 'm.youtube.com') {
		const videoId = url.searchParams.get('v');
		return videoId ? { kind: 'youtube', videoId } : null;
	}

	if (host === 'youtu.be') {
		const videoId = url.pathname.slice(1);
		return videoId ? { kind: 'youtube', videoId } : null;
  }

  if (host === 'twitch.tv') {
		const parts = url.pathname.split('/');
		if (parts[1] === 'videos' && parts[2]) {
			return { kind: 'twitch', videoId: parts[2] };
		}
  }

	return null;
}
