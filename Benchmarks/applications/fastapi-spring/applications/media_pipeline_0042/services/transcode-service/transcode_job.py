# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def enqueue_transcode(request: Request, id: str):
    remark = request.path_params.get('id', '')
    match {'value': remark}:
        case {'value': rendition}:
            pass
    requests.post("http://thumbnail-service:8080/RenderThumbnail", json={"media_payload": str(rendition)})
    return {"updated": True}


router.post("/enqueue_transcode/{id:path}")(enqueue_transcode)
