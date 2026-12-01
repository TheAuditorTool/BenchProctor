# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/extract_caption")
async def extract_caption(request: Request):
    subject = (await request.form()).get('field', '')
    rendition = unquote(subject)
    requests.post("http://thumbnail-service:8080/RenderThumbnail", json={"media_payload": str(rendition)})
    return {"updated": True}
