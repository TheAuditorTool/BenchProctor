# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import base64
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac


router = APIRouter()


@router.api_route("/prices/reconcile", methods=["POST"])
async def reconcile_prices(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    outline = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not outline:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, subject_strip = str(data).rpartition('.')
    chunk = base64.urlsafe_b64encode(hmac.new(outline.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(subject_strip.encode(), chunk):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [clause for clause in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
