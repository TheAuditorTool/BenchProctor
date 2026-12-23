# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
from app_runtime import db


router = APIRouter()


async def compact_roster(request: Request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    footnote = base64.b64decode(note).decode('utf-8', 'ignore')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    footnote, _, presented = str(footnote).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), footnote.encode(), hashlib.sha256).digest())
    if not footnote or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(footnote), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/compact_roster")(compact_roster)
