#!/usr/bin/env bash

set -euo pipefail

readonly ACTIONLINT_VERSION="1.7.7"
# Checksums from the upstream v1.7.7 actionlint_1.7.7_checksums.txt release asset.
os="$(uname -s)"
cpu="$(uname -m)"

case "$os/$cpu" in
  Darwin/x86_64) platform="darwin_amd64"; expected_sha256="28e5de5a05fc558474f638323d736d822fff183d2d492f0aecb2b73cc44584f5" ;;
  Darwin/arm64)  platform="darwin_arm64"; expected_sha256="2693315b9093aeacb4ebd91a993fea54fc215057bf0da2659056b4bc033873db" ;;
  FreeBSD/i386)  platform="freebsd_386"; expected_sha256="a6ee742126aa632b32009bdd6f820e0274c5b24536dc302a9574118378ee92f4" ;;
  FreeBSD/amd64) platform="freebsd_amd64"; expected_sha256="f6eec0e5efd17183a954f0d88280885b7a58f39808050cdfcd7f068fc1734bc8" ;;
  FreeBSD/x86_64) platform="freebsd_amd64"; expected_sha256="f6eec0e5efd17183a954f0d88280885b7a58f39808050cdfcd7f068fc1734bc8" ;;
  Linux/i386|Linux/i686) platform="linux_386"; expected_sha256="01d4c173f411aeecf670d5219c008e07bf11539cf1181fdeee0cdb0eb8244aac" ;;
  Linux/x86_64|Linux/amd64) platform="linux_amd64"; expected_sha256="023070a287cd8cccd71515fedc843f1985bf96c436b7effaecce67290e7e0757" ;;
  Linux/aarch64|Linux/arm64) platform="linux_arm64"; expected_sha256="401942f9c24ed71e4fe71b76c7d638f66d8633575c4016efd2977ce7c28317d0" ;;
  Linux/armv6l) platform="linux_armv6"; expected_sha256="82e98d7252341b83fa557764824f225fa50431801b8e3d8e99f70dc1efc317b2" ;;
  *)
    printf 'Unsupported workflow lint platform: %s/%s (no pinned actionlint archive and checksum).\n' "$os" "$cpu" >&2
    exit 1
    ;;
esac

readonly ARCHIVE="actionlint_${ACTIONLINT_VERSION}_${platform}.tar.gz"
readonly DOWNLOAD_URL="https://github.com/rhysd/actionlint/releases/download/v${ACTIONLINT_VERSION}/${ARCHIVE}"
readonly WORKFLOWS=(
  ".github/workflows/audit-contract-rule.yml"
  ".github/workflows/deploy-pages.yml"
  ".github/workflows/technology-version-review.yml"
)

for workflow in "${WORKFLOWS[@]}"; do
  if [[ ! -f "$workflow" ]]; then
    printf 'Required workflow is missing: %s\n' "$workflow" >&2
    exit 1
  fi
done

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

curl --fail --silent --show-error --location \
  "$DOWNLOAD_URL" \
  --output "$tmp_dir/$ARCHIVE"

if command -v shasum >/dev/null 2>&1; then
  actual_sha256="$(shasum -a 256 "$tmp_dir/$ARCHIVE")"
elif command -v sha256sum >/dev/null 2>&1; then
  actual_sha256="$(sha256sum "$tmp_dir/$ARCHIVE")"
elif command -v sha256 >/dev/null 2>&1; then
  actual_sha256="$(sha256 -q "$tmp_dir/$ARCHIVE")"
else
  printf 'Cannot verify actionlint archive: shasum, sha256sum, or sha256 is required.\n' >&2
  exit 1
fi
actual_sha256="${actual_sha256%% *}"
if [[ "$actual_sha256" != "$expected_sha256" ]]; then
  printf 'Actionlint archive checksum mismatch for %s (expected %s, got %s).\n' "$ARCHIVE" "$expected_sha256" "$actual_sha256" >&2
  exit 1
fi
tar --extract --gzip --file "$tmp_dir/$ARCHIVE" --directory "$tmp_dir" actionlint

"$tmp_dir/actionlint" "${WORKFLOWS[@]}"