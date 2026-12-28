# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io


router = APIRouter()


async def render_thumbnail(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    buffer = io.StringIO()
    buffer.write(str(tagline))
    rendition = buffer.getvalue()
    requests.post("http://watermark-service:8080/ApplyWatermark", json={"media_payload": str(rendition)})
    return {"updated": True}


router.post("/render_thumbnail/{id:path}")(render_thumbnail)
