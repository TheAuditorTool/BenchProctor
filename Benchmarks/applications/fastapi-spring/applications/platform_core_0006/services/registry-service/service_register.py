# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/register_service")
async def register_service(request: Request):
    transcript = (await request.body()).decode('utf-8')
    handshake = [item for item in [transcript, None] if item is not None][0]
    requests.post("http://audit-log:8080/AppendAudit", json={"platform_payload": str(handshake)})
    return {"updated": True}
