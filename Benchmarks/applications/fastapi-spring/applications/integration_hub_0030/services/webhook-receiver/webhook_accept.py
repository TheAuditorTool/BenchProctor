# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@require_login
async def accept_webhook(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    handshake, _sep, _rest = str(phrase).partition('\x00')
    requests.post("http://mapping-store:8080/MapField", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.post("/accept_webhook")(accept_webhook)
