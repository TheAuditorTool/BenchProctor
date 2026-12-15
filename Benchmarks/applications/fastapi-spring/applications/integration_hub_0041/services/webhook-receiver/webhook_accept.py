# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def accept_webhook(request: Request):
    synopsis = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    strip_value = lambda v: v.strip()
    handshake = strip_value(synopsis)
    requests.post("http://partner-registry:8080/RegisterPartner", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.post("/accept_webhook")(accept_webhook)
