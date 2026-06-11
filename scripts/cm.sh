#!/usr/bin/env bash
# cm — AI-powered concise commit: stage changes, let the model analyze the
# diff, and generate a meaningful commit message.
set -euo pipefail

API_KEY="${ANTHROPIC_API_KEY:-}"
MODEL="${CM_MODEL:-claude-sonnet-4-6}"
MAX_DIFF_WARN=500

# ── Stage ────────────────────────────────────────────────────────────────────
echo "📦 Staging all changes..."
git add -A

DIFF=$(git diff --cached --stat)
DIFF_CONTENT=$(git diff --cached)
DIFF_FILES=$(git diff --cached --name-status)

if [ -z "$DIFF" ]; then
  echo "⚠️  Nothing to commit."
  exit 0
fi

FILE_LIST=$(echo "$DIFF_FILES" | awk '{print $1, $2}' | head -30)
TOTAL_FILES=$(echo "$DIFF_FILES" | wc -l | tr -d ' ')
DIFF_LINE_COUNT=$(echo "$DIFF_CONTENT" | wc -l | tr -d ' ')

echo "   $TOTAL_FILES files staged"
echo ""

# ── Large diff warning ──────────────────────────────────────────────────────
if [ "$DIFF_LINE_COUNT" -gt "$MAX_DIFF_WARN" ]; then
  echo "⚠️  The diff is $DIFF_LINE_COUNT lines (threshold: $MAX_DIFF_WARN)."
  read -p "  Continue? [y/N] " -r WARN_ANS
  case "${WARN_ANS:-n}" in
    y|Y) ;;
    *)
      echo "  ❌ Aborted."
      git reset HEAD > /dev/null 2>&1 || true
      exit 0
      ;;
  esac
  echo ""
fi

# ── AI analysis ─────────────────────────────────────────────────────────────
if [ -z "$API_KEY" ]; then
  echo "⚠️  ANTHROPIC_API_KEY not set."
  echo "   Fall back to template mode."
  echo ""
  MSG="chore: $TOTAL_FILES files changed"
else
  echo "🤖 Analyzing diff with $MODEL..."

  # Build the prompt for Claude
  SYSTEM_PROMPT="You are a commit message generator. Analyze the git diff and output ONLY the commit message — one line, concise (max 72 chars), in English, following conventional commits format (e.g. 'feat(scope): description', 'fix(scope): description', 'chore(scope): description'). Use the diff to understand what changed and write a meaningful description. No explanations, no markdown, just the commit message."

  USER_PROMPT="Here is the git diff. Write a concise conventional-commit message.

Files changed ($TOTAL_FILES total):
$FILE_LIST

Diff stat:
$DIFF

Diff content:
$DIFF_CONTENT"

  # Escape the prompt for JSON
  ESCAPED_SYSTEM=$(echo "$SYSTEM_PROMPT" | python3 -c "import sys,json; print(json.dumps(sys.stdin.read()))" 2>/dev/null || echo "\"$SYSTEM_PROMPT\"")
  ESCAPED_USER=$(echo "$USER_PROMPT" | python3 -c "import sys,json; print(json.dumps(sys.stdin.read()))" 2>/dev/null || echo "\"$USER_PROMPT\"")

  JSON_BODY=$(cat << EOF
{
  "model": "$MODEL",
  "max_tokens": 128,
  "system": $ESCAPED_SYSTEM,
  "messages": [
    {"role": "user", "content": $ESCAPED_USER}
  ]
}
EOF
)

  RESPONSE=$(curl -s https://api.anthropic.com/v1/messages \
    -H "Content-Type: application/json" \
    -H "x-api-key: $API_KEY" \
    -H "anthropic-version: 2023-06-01" \
    -d "$JSON_BODY" 2>&1)

  # Parse the response
  MSG=$(echo "$RESPONSE" | python3 -c "
import sys, json
try:
    data = json.load(sys.stdin)
    if 'content' in data:
        for block in data['content']:
            if block['type'] == 'text':
                print(block['text'].strip())
                break
    elif 'error' in data:
        print('ERROR:' + data['error']['message'], file=sys.stderr)
except Exception as e:
    print('ERROR:' + str(e), file=sys.stderr)
" 2>/dev/null)

  if [ -z "$MSG" ] || echo "$MSG" | grep -q "^ERROR:"; then
    echo "⚠️  Model call failed, using fallback."
    echo "   ${MSG:-}"
    MSG="chore: $TOTAL_FILES files changed"
  fi

  echo ""
fi

# ── Confirm ──────────────────────────────────────────────────────────────────
echo "  📦 Commit message:"
echo "     $MSG"
echo ""

read -p "  Proceed? [Y/n/e] (Y=commit, n=abort, e=edit) " -r ANS
case "${ANS:-y}" in
  y|Y|"")
    git commit -m "$MSG"
    echo "  ✅ Committed."
    ;;
  e|E)
    read -p "  Edit message: " -r CUSTOM
    git commit -m "${CUSTOM:-$MSG}"
    echo "  ✅ Committed."
    ;;
  *)
    echo "  ❌ Aborted."
    git reset HEAD > /dev/null 2>&1 || true
    exit 0
    ;;
esac
