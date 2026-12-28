# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/verify_mfa", methods=["POST"])
async def verify_mfa(request: Request):
    passage = (await request.body()).decode('utf-8')
    def normalize(value):
        return value.strip()
    persona = normalize(passage)
    requests.post("http://session-store:8080/CreateSession", json={"identity_payload": str(persona)})
    return {"updated": True}
