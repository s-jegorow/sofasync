export type Source =
	| { kind: 'youtube'; videoId: string }
	| { kind: 'twitch'; videoId: string }
	| { kind: 'file'; file: File };

export type Participant = {
	name: string;
	isHost: boolean;
};
