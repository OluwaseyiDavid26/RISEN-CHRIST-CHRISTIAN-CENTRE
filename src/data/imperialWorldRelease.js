export const IMPERIAL_WORLD_REPOSITORY = "OluwaseyiDavid26/RISEN-CHRIST-CHRISTIAN-CENTRE";
export const releaseTagPattern = /^imperial-world-v((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))$/;
const githubReleaseBase = `https://github.com/${IMPERIAL_WORLD_REPOSITORY}/releases/download`;

export function imperialWorldApkUrl(version) {
  return `${githubReleaseBase}/imperial-world-v${version}/the-imperial-world-v${version}.apk`;
}

export function isImperialWorldRelease(release) {
  return (
    release != null &&
    typeof release.version === "string" &&
    releaseTagPattern.test(`imperial-world-v${release.version}`) &&
    release.apkUrl === imperialWorldApkUrl(release.version) &&
    Number.isSafeInteger(release.versionCode) &&
    release.versionCode > 0 &&
    Number.isSafeInteger(release.sizeBytes) &&
    release.sizeBytes > 0 &&
    typeof release.sha256 === "string" &&
    /^[0-9a-f]{64}$/.test(release.sha256) &&
    typeof release.releasedAt === "string" &&
    Number.isFinite(Date.parse(release.releasedAt))
  );
}
