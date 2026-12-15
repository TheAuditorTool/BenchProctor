# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def register_partner(request: Request):
    note = request.headers.get('origin', '')
    try:
        handshake = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        handshake = note
    requests.post("http://retry-service:8080/QueueRetry", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.post("/register_partner")(register_partner)
