# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/start_recovery")
@require_login
async def start_recovery(request: Request):
    excerpt = (request.headers.getlist('x-tag') or [''])[0]
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(excerpt)
    persona = collected
    requests.post("http://mfa-service:8080/VerifyMfa", json={"identity_payload": str(persona)})
    return {"updated": True}
