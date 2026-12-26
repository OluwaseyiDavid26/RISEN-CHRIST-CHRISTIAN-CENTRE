#!/usr/bin/env python3
"""Prepare the two public GitHub Release assets from a signed Android APK."""
import argparse
from datetime import datetime, timezone
import hashlib
import json
import re
import shutil
import subprocess
from pathlib import Path

PACKAGE = "com.theimperialworld.app"
SIGNER_SHA256 = "0235473c1fd20b670edc01d75713ac16126a94049168419828b2172a2c6f65ce"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("apk", type=Path)
    parser.add_argument("output", type=Path, help="new directory for the two release assets")
    args = parser.parse_args()

    try:
        signature = subprocess.check_output(
            ["apksigner", "verify", "--print-certs", args.apk],
            text=True,
        )
        badging = subprocess.check_output(["aapt", "dump", "badging", args.apk], text=True)
    except (OSError, subprocess.CalledProcessError) as error:
        parser.error(f"APK verification failed: {error}")

    certificates = re.findall(r"^Signer #\d+ certificate SHA-256 digest: ([0-9a-f]+)$", signature, re.M)
    if certificates != [SIGNER_SHA256]:
        parser.error("APK must be signed with the official Imperial World release certificate.")

    package = re.search(
        r"^package: name='([^']+)' versionCode='([1-9]\d*)' versionName='([^']+)'",
        badging,
        re.M,
    )
    if not package or package[1] != PACKAGE:
        parser.error(f"APK must use package {PACKAGE} and a positive version code.")
    version = package[3]
    if not re.fullmatch(r"(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)", version):
        parser.error("APK versionName must have a stable major.minor.patch version.")

    args.output.mkdir(parents=True)
    filename = f"the-imperial-world-v{version}.apk"
    apk = args.output / filename
    shutil.copyfile(args.apk, apk)
    digest = hashlib.sha256()
    with apk.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    sidecar = {
        "version": version,
        "versionCode": int(package[2]),
        "sha256": digest.hexdigest(),
        "sizeBytes": apk.stat().st_size,
        "stagedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
    }
    (args.output / "imperial-world-release.json").write_text(
        json.dumps(sidecar, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Release tag: imperial-world-v{version}")
    print(f"APK: {apk}")
    print(f"SHA-256: {sidecar['sha256']}")


if __name__ == "__main__":
    main()
