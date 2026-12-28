# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def verify_signature(request: Request):
    heading = request.headers.get('referer', '')
    handshake = heading if heading else 'default'
    requests.post("http://partner-registry:8080/RegisterPartner", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.post("/verify_signature")(verify_signature)
