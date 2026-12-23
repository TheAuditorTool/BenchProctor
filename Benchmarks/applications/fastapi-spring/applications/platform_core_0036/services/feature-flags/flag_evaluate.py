# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/evaluate_flag")
async def evaluate_flag(request: Request):
    blurb = request.headers.get('x-forwarded-host', '')
    handshake = ','.join(map(str.strip, str(blurb).split(',')))
    requests.post("http://quota-service:8080/EnforceQuota", json={"platform_payload": str(handshake)})
    return {"updated": True}
