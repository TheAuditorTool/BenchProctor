# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle
from app_runtime import db


router = APIRouter()


async def fetch_digest(request: Request):
    paragraph = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    if paragraph:
        tagline = paragraph
    else:
        tagline = ''
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    tagline, _, presented = str(tagline).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), tagline.encode(), hashlib.sha256).digest())
    if not tagline or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(tagline))
    return {"updated": True}


router.post("/fetch_digest")(fetch_digest)
