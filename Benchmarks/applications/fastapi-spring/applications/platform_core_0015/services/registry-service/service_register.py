# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/register_service/{id}")
async def register_service(request: Request, id: str):
    note = request.path_params.get('id', '')
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(note)
    handshake = collected
    requests.post("http://quota-service:8080/EnforceQuota", json={"platform_payload": str(handshake)})
    return {"updated": True}
