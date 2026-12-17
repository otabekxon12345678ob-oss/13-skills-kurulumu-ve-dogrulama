#!/usr/bin/env bash
# 13 ta skill'ni global (foydalanuvchi darajasida) o'rnatadi va tekshiradi.
# Ishlatish:  bash scripts/install-skills.sh
# Talab: Node.js (npx). https://nodejs.org
set -u

SKILLS=(
  "https://github.com/mattpocock/skills grill-me"
  "https://github.com/juliusbrussee/caveman caveman"
  "https://github.com/vercel-labs/agent-browser agent-browser"
  "https://github.com/vercel-labs/skills find-skills"
  "https://github.com/github/awesome-copilot anti-ui-slop"
  "https://github.com/vercel-labs/agent-skills web-design-guidelines"
  "https://github.com/anthropics/skills canvas-design"
  "https://github.com/coreyhaines31/marketingskills seo-audit"
  "https://github.com/coreyhaines31/marketingskills ai-seo"
  "https://github.com/kar2phi/video-lens video-lens"
  "https://github.com/browser-use/video-use video-use"
  "https://github.com/coreyhaines31/marketingskills content-strategy"
  "https://github.com/coreyhaines31/marketingskills pricing"
)

if ! command -v npx >/dev/null 2>&1; then
  echo "npx topilmadi. Avval Node.js o'rnating: https://nodejs.org" >&2
  exit 1
fi

failed=()
for entry in "${SKILLS[@]}"; do
  url=${entry% *}
  skill=${entry##* }
  echo "=== $skill"
  # </dev/null: npx stdin'ni yutib, tsiklni to'xtatib qo'ymasligi uchun
  if ! npx -y skills add "$url" --skill "$skill" -g -y </dev/null; then
    failed+=("$skill")
  fi
done

echo
echo "=== Tekshiruv"
list=$(npx -y skills list -g </dev/null 2>&1)
for entry in "${SKILLS[@]}"; do
  skill=${entry##* }
  if grep -qw -- "$skill" <<<"$list"; then
    echo "OK      $skill"
  else
    echo "YO'Q    $skill"
    failed+=("$skill")
  fi
done

if ((${#failed[@]})); then
  echo
  echo "O'rnatilmaganlar: ${failed[*]}" >&2
  exit 1
fi
echo
echo "13 ta skill'ning hammasi o'rnatildi. Claude Code'ni qayta oching."
