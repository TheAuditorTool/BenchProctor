# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
from app_runtime import redis_client


router = APIRouter()


@router.api_route("/resolve_manifest", methods=["POST"])
async def resolve_manifest(request: Request):
    passage = redis_client.get('user_data')
    persona = [item for item in [passage, None] if item is not None][0]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    persona, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), persona.encode(), hashlib.sha256).digest())
    if not persona or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(persona), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
