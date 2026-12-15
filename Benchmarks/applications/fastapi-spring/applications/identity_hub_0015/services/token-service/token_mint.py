# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/mint_token", methods=["POST"])
async def mint_token(request: Request):
    citation = request.headers.get('authorization', '')
    form = FormData(payload=citation)
    persona = form.payload
    requests.post("http://recovery-service:8080/StartRecovery", json={"identity_payload": str(persona)})
    return {"updated": True}
