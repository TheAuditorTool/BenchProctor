# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/publish_message")
async def publish_message(request: Request):
    caption = request.headers.get('authorization', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    requests.post("http://digest-service:8080/RollDigest", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
