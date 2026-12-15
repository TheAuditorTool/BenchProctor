# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def apply_watermark(request: Request):
    memo = (await request.body()).decode('utf-8')
    rendition = '{}'.format(memo)
    requests.post("http://thumbnail-service:8080/RenderThumbnail", json={"media_payload": str(rendition)})
    return {"updated": True}


router.add_api_route("/apply_watermark", apply_watermark, methods=["POST"])
