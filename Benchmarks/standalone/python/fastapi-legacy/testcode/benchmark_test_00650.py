# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


router = APIRouter()


@router.post("/drivers/unlock")
async def unlock_drivers(request: Request):
    remark = (await request.body()).decode('utf-8')
    data = json.loads(remark).get('value', '')
    chunk_field = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not chunk_field:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, block = str(data).rpartition('.')
    fragment = base64.urlsafe_b64encode(hmac.new(chunk_field.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(block.encode(), fragment):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
