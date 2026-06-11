import { Helmet } from '@modern-js/runtime/head';
import { useState } from 'react';

const API_BASE = 'http://localhost:3000';

interface PostResponse {
  id: number;
  content: string;
  imageUrl: string | null;
  type: string;
  authorId: number;
  createdAt: string;
  updatedAt: string;
}

export default function Square() {
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<PostResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const trimmed = content.trim();
    if (!trimmed) return;

    setSubmitting(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: trimmed }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text}`);
      }

      const data: PostResponse = await res.json();
      setResult(data);
      setContent('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>weChange — Square</title>
      </Helmet>
      <div style={{ padding: 24, maxWidth: 600, margin: '0 auto' }}>
        <h1>Square</h1>
        <p style={{ color: '#666', marginBottom: 20 }}>
          Share your fitness moment with the community.
        </p>

        {/* Input Area */}
        <div style={{ marginBottom: 24 }}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows={4}
            style={{
              width: '100%',
              padding: 12,
              fontSize: 15,
              borderRadius: 8,
              border: '1px solid #ccc',
              resize: 'vertical',
              boxSizing: 'border-box',
            }}
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || !content.trim()}
            style={{
              marginTop: 12,
              padding: '10px 28px',
              fontSize: 15,
              fontWeight: 600,
              border: 'none',
              borderRadius: 8,
              cursor: submitting || !content.trim() ? 'not-allowed' : 'pointer',
              background: submitting || !content.trim() ? '#ccc' : '#4f46e5',
              color: '#fff',
            }}
          >
            {submitting ? 'Posting...' : 'Post'}
          </button>
        </div>

        {/* Feedback */}
        {error && (
          <div
            style={{
              padding: 12,
              borderRadius: 8,
              background: '#fef2f2',
              color: '#dc2626',
              border: '1px solid #fecaca',
            }}
          >
            {error}
          </div>
        )}

        {result && (
          <div
            style={{
              padding: 16,
              borderRadius: 8,
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
            }}
          >
            <p style={{ fontWeight: 700, color: '#166534', margin: 0 }}>✅ Post published!</p>
            <p style={{ margin: '8px 0 0', color: '#333' }}>{result.content}</p>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#888' }}>
              #{result.id} · {new Date(result.createdAt).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
