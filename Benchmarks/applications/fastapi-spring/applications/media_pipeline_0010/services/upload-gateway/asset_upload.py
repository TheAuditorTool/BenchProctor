# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/upload_asset", methods=["POST"])
async def upload_asset(request: Request):
    phrase = request.headers.get('referer', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    requests.post("http://caption-service:8080/ExtractCaption", json={"media_payload": str(rendition)})
    return {"updated": True}
