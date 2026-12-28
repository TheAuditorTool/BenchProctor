# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def request_approval(request: Request):
    synopsis = request.headers.get('user-agent', '')
    if synopsis:
        summary = synopsis
    else:
        summary = ''
    requests.post("http://artifact-store:8080/PublishArtifact", json={"delivery_payload": str(summary)})
    return {"updated": True}


router.add_api_route("/request_approval", request_approval, methods=["POST"])
