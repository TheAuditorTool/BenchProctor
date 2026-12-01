# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/append_audit")
async def append_audit(request: Request):
    excerpt = request.headers.get('user-agent', '')
    persona = f'{excerpt!s}'
    requests.post("http://config-service:8080/RolloutConfig", json={"platform_payload": str(persona)})
    return {"updated": True}
