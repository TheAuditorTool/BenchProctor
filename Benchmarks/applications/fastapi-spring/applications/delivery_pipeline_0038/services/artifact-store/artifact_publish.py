# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def publish_artifact(request: Request):
    heading = request.headers.get('accept', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    transcript = ','.join(parts)
    requests.post("http://release-api:8080/CutRelease", json={"delivery_payload": str(transcript)})
    return {"updated": True}


router.post("/publish_artifact")(publish_artifact)
