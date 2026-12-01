# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/render_thumbnail")
async def render_thumbnail(request: Request):
    caption = request.query_params.get('id', '')
    def normalize(value):
        return value.strip()
    montage = normalize(caption)
    requests.post("http://upload-gateway:8080/UploadAsset", json={"media_payload": str(montage)})
    return {"updated": True}
