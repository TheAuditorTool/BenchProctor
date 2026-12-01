# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/transform_payload")
async def transform_payload(request: Request):
    excerpt = request.headers.get('user-agent', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    requests.post("http://partner-registry:8080/RegisterPartner", json={"integrations_payload": str(handshake)})
    return {"updated": True}
