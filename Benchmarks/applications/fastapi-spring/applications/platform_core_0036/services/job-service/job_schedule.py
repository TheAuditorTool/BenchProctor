# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def schedule_job(request: Request):
    blurb = request.headers.get('accept', '')
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    requests.post("http://config-service:8080/RolloutConfig", json={"platform_payload": str(handshake)})
    return {"updated": True}


router.add_api_route("/schedule_job", schedule_job, methods=["POST"])
