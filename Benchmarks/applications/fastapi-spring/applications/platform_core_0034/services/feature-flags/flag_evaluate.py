# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/evaluate_flag")
async def evaluate_flag(request: Request):
    subtitle = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    requests.post("http://audit-log:8080/AppendAudit", json={"platform_payload": str(handshake)})
    return {"updated": True}
