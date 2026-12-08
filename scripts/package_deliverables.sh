#!/usr/bin/env bash
set -e

echo "📦 [PACKAGING] Bundling all verified deliverables into /out archive..."
mkdir -p out/archive

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
ARCHIVE_NAME="magicswap_deliverables_${TIMESTAMP}.tar.gz"

tar -czf "out/archive/${ARCHIVE_NAME}" -C out videos graphics

echo "✅ Deliverables successfully packaged: out/archive/${ARCHIVE_NAME}"
