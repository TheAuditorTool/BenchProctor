# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def purge_cdn(request: Request, id: str):
    passage = request.path_params.get('id', '')
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    rendition = ','.join(collected)
    requests.post("http://stream-packager:8080/BuildManifest", json={"media_payload": str(rendition)})
    return {"updated": True}


router.add_api_route("/purge_cdn/{id:path}", purge_cdn, methods=["POST"])
