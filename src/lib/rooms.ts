// placeholder, pocketbase hands out the ids later
export function createRoomId(): string {
	return crypto.randomUUID().slice(0, 8);
}
