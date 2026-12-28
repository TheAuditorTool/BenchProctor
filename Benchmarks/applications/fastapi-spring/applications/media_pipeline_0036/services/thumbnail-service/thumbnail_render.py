# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def render_thumbnail(request: Request):
    paragraph = (request.headers.getlist('x-tag') or [''])[0]
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(paragraph)
    montage = collected
    requests.post("http://upload-gateway:8080/UploadAsset", json={"media_payload": str(montage)})
    return {"updated": True}


router.add_api_route("/render_thumbnail", render_thumbnail, methods=["POST"])
