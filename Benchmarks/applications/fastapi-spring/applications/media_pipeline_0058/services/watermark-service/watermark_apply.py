# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def apply_watermark(request: Request):
    memo = request.query_params.get('id', '')
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    requests.post("http://thumbnail-service:8080/RenderThumbnail", json={"media_payload": str(rendition)})
    return {"updated": True}


router.post("/apply_watermark")(apply_watermark)
