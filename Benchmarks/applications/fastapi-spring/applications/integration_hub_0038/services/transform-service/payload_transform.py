# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@require_login
async def transform_payload(request: Request):
    passage = request.headers.get('accept', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    requests.post("http://webhook-receiver:8080/AcceptWebhook", json={"integrations_payload": str(handshake)})
    return {"updated": True}


router.add_api_route("/transform_payload", transform_payload, methods=["POST"])
