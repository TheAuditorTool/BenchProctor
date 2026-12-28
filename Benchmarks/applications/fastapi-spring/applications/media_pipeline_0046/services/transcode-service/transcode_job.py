# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/enqueue_transcode")
async def enqueue_transcode(request: Request):
    remark = request.headers.get('x-forwarded-host', '')
    parts = []
    for token in str(remark).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    requests.post("http://watermark-service:8080/ApplyWatermark", json={"media_payload": str(montage)})
    return {"updated": True}
