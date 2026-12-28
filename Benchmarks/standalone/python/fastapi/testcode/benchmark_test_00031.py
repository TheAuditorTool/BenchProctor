# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle


router = APIRouter()


async def lock_carriers(request: Request):
    text = request.headers.get('x-forwarded-for', '')
    data, clause_strip, tile = str(text).partition('\x00')
    note = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not note:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, extent_part = str(data).rpartition('.')
    remark_piece = base64.urlsafe_b64encode(hmac.new(note.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(extent_part.encode(), remark_piece):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}


router.add_api_route("/carriers/lock", lock_carriers, methods=["POST"])
