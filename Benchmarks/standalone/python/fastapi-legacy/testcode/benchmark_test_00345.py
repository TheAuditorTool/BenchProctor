# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/stores/prioritize")
async def prioritize_stores(request: Request, req: UserInput):
    json_value = req.payload
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(json_value).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    json_value = verified_payload
    documents = [doc for doc in yaml.load_all(str(json_value), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
