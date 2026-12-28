# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/apply_watermark")
async def apply_watermark(request: Request):
    subject = (await request.body()).decode('utf-8')
    montage = [item for item in [subject, None] if item is not None][0]
    requests.post("http://caption-service:8080/ExtractCaption", json={"media_payload": str(montage)})
    return {"updated": True}
