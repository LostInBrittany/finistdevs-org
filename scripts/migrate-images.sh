#!/bin/bash
#
# migrate-images.sh
# Migrates WordPress images into the 11ty image directory.
# Safe to run multiple times (idempotent, uses cp).
# Run from the project root directory.

set -euo pipefail

# Ensure we're at the project root
if [[ ! -d "wp-content" ]]; then
  echo "Error: wp-content/ not found. Run this script from the project root." >&2
  exit 1
fi

copied=0
skipped=0
total_bytes=0

# ── 1. wp-content/uploads/ → img/uploads/ ────────────────────────────

echo "=== Migrating wp-content/uploads/ → img/uploads/ ==="

# Directories to skip entirely inside uploads/
SKIP_YEARS="2020 2021 2022 2025 2026"
SKIP_DIRS="wpcf7_captcha"

while IFS= read -r -d '' src; do
  # Relative path under wp-content/uploads/
  rel="${src#wp-content/uploads/}"

  # Skip empty-year directories
  skip=false
  for y in $SKIP_YEARS; do
    if [[ "$rel" == "$y/"* ]]; then
      skip=true
      break
    fi
  done
  $skip && { ((skipped++)); continue; }

  # Skip wpcf7_captcha directory
  for d in $SKIP_DIRS; do
    if [[ "$rel" == "$d/"* ]]; then
      skip=true
      break
    fi
  done
  $skip && { ((skipped++)); continue; }

  # Skip PDF files
  if [[ "$rel" == *.pdf || "$rel" == *.PDF ]]; then
    ((skipped++))
    continue
  fi

  # Skip WordPress-generated thumbnail variants (-NNNxNNN.ext)
  basename_part="$(basename "$rel")"
  if [[ "$basename_part" =~ -[0-9]+x[0-9]+\.[^.]+$ ]]; then
    ((skipped++))
    continue
  fi

  # Copy the file, preserving directory structure
  dest="img/uploads/${rel}"
  mkdir -p "$(dirname "$dest")"
  cp -p "$src" "$dest"

  size=$(stat -f%z "$dest" 2>/dev/null || stat -c%s "$dest" 2>/dev/null || echo 0)
  total_bytes=$((total_bytes + size))
  ((copied++))

done < <(find wp-content/uploads -type f -print0 2>/dev/null)

# ── 2. wp-content/gallery/ → img/gallery/ ────────────────────────────

echo "=== Migrating wp-content/gallery/ → img/gallery/ ==="

while IFS= read -r -d '' src; do
  rel="${src#wp-content/gallery/}"

  # Skip thumbs/ subdirectories
  if [[ "$rel" == */thumbs/* || "$rel" == thumbs/* ]]; then
    ((skipped++))
    continue
  fi

  dest="img/gallery/${rel}"
  mkdir -p "$(dirname "$dest")"
  cp -p "$src" "$dest"

  size=$(stat -f%z "$dest" 2>/dev/null || stat -c%s "$dest" 2>/dev/null || echo 0)
  total_bytes=$((total_bytes + size))
  ((copied++))

done < <(find wp-content/gallery -type f -print0 2>/dev/null)

# ── 3. Summary ───────────────────────────────────────────────────────

if command -v numfmt &>/dev/null; then
  human_size=$(numfmt --to=iec "$total_bytes")
elif command -v gnumfmt &>/dev/null; then
  human_size=$(gnumfmt --to=iec "$total_bytes")
else
  # Fallback: show MB
  human_size="$((total_bytes / 1024 / 1024)) MB"
fi

echo ""
echo "=== Migration complete ==="
echo "  Files copied:  $copied"
echo "  Files skipped: $skipped"
echo "  Space used:    $human_size"
