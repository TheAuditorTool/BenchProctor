# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def mint_token(request: Request):
    subtitle = request.headers.get('accept', '')
    parts = str(subtitle).split(',')
    persona = ' '.join(parts)
    requests.post("http://mfa-service:8080/VerifyMfa", json={"identity_payload": str(persona)})
    return {"updated": True}


router.add_api_route("/mint_token", mint_token, methods=["POST"])
