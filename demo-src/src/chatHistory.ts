import type { ChatTurn, SourceItem } from "./api";

interface StoredChatMessage extends ChatTurn {
  corpCode: string;
  sources?: SourceItem[];
  createdAt: number;
}

// Each recording was captured with an empty history. Keep each replay independent.
export async function getMessages(_corpCode: string): Promise<StoredChatMessage[]> {
  return [];
}

export async function getRecentHistory(_corpCode: string, _limit: number): Promise<ChatTurn[]> {
  return [];
}

export async function saveMessage(_message: StoredChatMessage): Promise<void> {}
