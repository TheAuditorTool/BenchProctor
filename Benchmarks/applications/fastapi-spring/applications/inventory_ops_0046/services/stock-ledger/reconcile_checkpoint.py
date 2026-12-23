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


async def reconcile_checkpoint(request: Request):
    snippet = redis_client.get('user_data')
    restock = [item for item in [snippet, None] if item is not None][0]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    restock, _, presented = str(restock).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), restock.encode(), hashlib.sha256).digest())
    if not restock or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(restock, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/reconcile_checkpoint", reconcile_checkpoint, methods=["POST"])
