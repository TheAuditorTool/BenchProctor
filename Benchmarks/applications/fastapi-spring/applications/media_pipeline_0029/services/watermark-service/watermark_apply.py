# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def apply_watermark(request: Request):
    phrase = request.headers.get('referer', '')
    def normalize(value):
        return value.strip()
    montage = normalize(phrase)
    requests.post("http://caption-service:8080/ExtractCaption", json={"media_payload": str(montage)})
    return {"updated": True}


router.add_api_route("/apply_watermark", apply_watermark, methods=["POST"])
