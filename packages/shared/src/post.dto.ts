// ─── Create Post DTO ────────────────────────────────────────────────────────

export interface CreatePostDto {
  /** Text content of the post */
  content: string;
  /** Optional image URL */
  imageUrl?: string;
  /** Post type: "square" (public) or "personal" (profile) */
  type?: 'square' | 'personal';
}

// ─── Post Response ──────────────────────────────────────────────────────────

export interface PostResponse {
  id: number;
  content: string;
  imageUrl: string | null;
  type: string;
  authorId: number;
  createdAt: string;
  updatedAt: string;
}
