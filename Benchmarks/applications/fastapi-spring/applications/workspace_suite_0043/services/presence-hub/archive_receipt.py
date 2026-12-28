# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


router = APIRouter()


async def archive_receipt(request: Request):
    note = (await request.body()).decode('utf-8')
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    footnote = ','.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    footnote, _, presented = str(footnote).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), footnote.encode(), hashlib.sha256).digest())
    if not footnote or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(footnote), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/archive_receipt")(archive_receipt)
