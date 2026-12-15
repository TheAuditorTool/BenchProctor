# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/create_session")
async def create_session(request: Request):
    subtitle = request.query_params.get('id', '')
    persona = unquote(subtitle)
    requests.post("http://consent-registry:8080/RecordConsent", json={"identity_payload": str(persona)})
    return {"updated": True}
