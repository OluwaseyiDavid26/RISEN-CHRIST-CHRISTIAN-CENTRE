# Updating the Imperial World Android download

The church download page is [thechristempire.org/app](https://www.thechristempire.org/app). The app checks [the public release manifest](https://www.thechristempire.org/imperial-world/latest.json). The manifest contains `version`, `versionCode`, `apkUrl`, `sha256`, `sizeBytes` and `releasedAt` (UTC).

## Publish a new APK

Build and test a signed release on an Android device before publishing. Give each release a new version name and a higher Android version code.

With Python 3 and the Android SDK build tools (`aapt` and `apksigner`) on your path, run this from the church site checkout. Use a new staging folder for each version.

```sh
python3 scripts/stage-android-release.py /path/to/signed-release.apk /path/to/new-release-folder
```

Create a draft GitHub Release in [the church repository](https://github.com/OluwaseyiDavid26/RISEN-CHRIST-CHRISTIAN-CENTRE/releases) using the tag printed by the script. Upload both files from the staging folder, then publish a regular release. The wrapper script checks the package name and release signing certificate. GitHub records the binary digest. The website checks GitHub’s asset digest and size before showing the newest eligible build. If GitHub's API limits requests, the website uses the latest release’s staged metadata and checks the public APK’s size. In that case the manifest date reflects when the APK was staged. Allow about 15 minutes for the website’s cache.

Keep the previous release assets available. Verify the manifest and the public download SHA-256 after publication.

## Use a pinned release

`src/data/imperialWorldFallback.json` holds the last verified fallback. If GitHub cannot be reached or neither check finds a newer release, the website and update endpoint use it. To update the fallback, verify the new public APK, replace all six fields with those from its verified public manifest, build the website, and deploy the change from `main`.

For a rollback, mark the affected GitHub release as a prerelease or return it to draft if repository settings allow it. If the affected release is the pinned fallback, also replace the fallback with the last known-good release and redeploy.
