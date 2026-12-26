import fallback from "../src/data/imperialWorldFallback.json" with { type: "json" };
import {
  IMPERIAL_WORLD_REPOSITORY,
  imperialWorldApkUrl,
  isImperialWorldRelease,
  releaseTagPattern,
} from "../src/data/imperialWorldRelease.js";

const repoApi = `https://api.github.com/repos/${IMPERIAL_WORLD_REPOSITORY}`;
const sidecarName = "imperial-world-release.json";
const latestSidecarUrl = `https://github.com/${IMPERIAL_WORLD_REPOSITORY}/releases/latest/download/${sidecarName}`;

async function getJson(url, accept = "application/vnd.github+json") {
  const response = await fetch(url, {
    headers: { Accept: accept },
    signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) throw new Error(`GitHub release request failed (${response.status})`);
  return response.json();
}

async function readLatestDownload() {
  const metadata = await getJson(latestSidecarUrl, "application/octet-stream");
  const release = {
    version: metadata.version,
    versionCode: metadata.versionCode,
    apkUrl: imperialWorldApkUrl(metadata.version),
    sha256: metadata.sha256,
    sizeBytes: metadata.sizeBytes,
    releasedAt: metadata.stagedAt,
  };
  if (!isImperialWorldRelease(release) || release.versionCode <= fallback.versionCode) return fallback;

  const asset = await fetch(release.apkUrl, {
    method: "HEAD",
    signal: AbortSignal.timeout(3500),
  });
  if (
    !asset.ok ||
    asset.headers.get("Content-Type") !== "application/vnd.android.package-archive" ||
    Number(asset.headers.get("Content-Length")) !== release.sizeBytes
  ) return fallback;

  return release;
}

async function readRelease(release) {
  const version = release.tag_name?.match(releaseTagPattern)?.[1];
  if (!version || release.draft || release.prerelease || !release.published_at) return null;

  const apkUrl = imperialWorldApkUrl(version);
  const apk = release.assets?.find((asset) => asset.browser_download_url === apkUrl);
  const sidecar = release.assets?.find((asset) => asset.name === sidecarName);
  if (
    apk?.state !== "uploaded" ||
    sidecar?.state !== "uploaded" ||
    !Number.isSafeInteger(sidecar.id) ||
    sidecar.size > 1024
  ) return null;

  const sidecarUrl = `${apkUrl.slice(0, apkUrl.lastIndexOf("/") + 1)}${sidecarName}`;
  if (sidecar.browser_download_url !== sidecarUrl) return null;

  const metadata = await getJson(sidecarUrl, "application/octet-stream");
  const manifest = {
    version,
    versionCode: metadata.versionCode,
    apkUrl,
    sha256: metadata.sha256,
    sizeBytes: metadata.sizeBytes,
    releasedAt: release.published_at,
  };
  if (
    !isImperialWorldRelease(manifest) ||
    apk.size !== manifest.sizeBytes ||
    apk.digest !== `sha256:${manifest.sha256}`
  ) return null;

  return manifest;
}

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    let release = fallback;
    let cacheControl = "s-maxage=900, stale-while-revalidate=86400";
    try {
      const releases = await getJson(`${repoApi}/releases?per_page=12`);
      const candidates = releases.filter((item) => item.assets?.some((asset) => asset.name === sidecarName));
      const checks = await Promise.allSettled(candidates.map(readRelease));
      for (const result of checks) {
        if (result.status === "rejected") {
          cacheControl = "s-maxage=60";
        } else if (result.value?.versionCode > release.versionCode) {
          release = result.value;
        }
      }
    } catch {
      cacheControl = "s-maxage=300";
      try {
        release = await readLatestDownload();
      } catch {
        cacheControl = "s-maxage=60";
      }
    }

    return new Response(request.method === "HEAD" ? null : JSON.stringify(release), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60",
        "Vercel-CDN-Cache-Control": cacheControl,
        "X-Content-Type-Options": "nosniff",
      },
    });
  },
};
