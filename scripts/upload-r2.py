"""Upload processed route images to Cloudflare R2."""

from __future__ import annotations

import os
from pathlib import Path

import boto3
from botocore.config import Config

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "r2-images"
BUCKET = os.environ.get("R2_BUCKET", "luzhe")
CACHE_CONTROL = "public, max-age=31536000, immutable"


def require_env(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value:
        raise SystemExit(f"Missing required environment variable: {name}")
    return value


def main() -> None:
    endpoint = require_env("R2_ENDPOINT")
    access_key = require_env("AWS_ACCESS_KEY_ID")
    secret_key = require_env("AWS_SECRET_ACCESS_KEY")

    client = boto3.client(
        "s3",
        endpoint_url=endpoint,
        aws_access_key_id=access_key,
        aws_secret_access_key=secret_key,
        region_name="auto",
        config=Config(signature_version="s3v4", retries={"max_attempts": 5, "mode": "standard"}),
    )

    client.head_bucket(Bucket=BUCKET)
    files = sorted(SOURCE.rglob("*.jpg"))
    if not files:
        raise SystemExit(f"No images found in {SOURCE}")

    for path in files:
        key = path.relative_to(SOURCE).as_posix()
        client.upload_file(
            str(path),
            BUCKET,
            key,
            ExtraArgs={
                "ContentType": "image/jpeg",
                "CacheControl": CACHE_CONTROL,
                "ContentDisposition": "inline",
            },
        )
        head = client.head_object(Bucket=BUCKET, Key=key)
        print(f"{key}\t{head['ContentLength']} bytes\t{head['ContentType']}")

    print(f"Uploaded {len(files)} images to bucket '{BUCKET}' for https://img.luzhe.com/")


if __name__ == "__main__":
    main()
