# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/register_service")
@require_login
async def register_service(request: Request):
    summary = (request.headers.getlist('x-tag') or [''])[0]
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(summary)
    handshake = collected
    requests.post("http://secret-broker:8080/FetchSecret", json={"platform_payload": str(handshake)})
    return {"updated": True}
