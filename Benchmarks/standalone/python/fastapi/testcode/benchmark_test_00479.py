# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle
import contextvars


edition_column: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/resume")
async def resume_lessons(request: Request):
    card = request.headers.get('origin', '')
    edition_column.set(card)
    data = edition_column.get()
    item_page = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not item_page:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, note = str(data).rpartition('.')
    chunk = base64.urlsafe_b64encode(hmac.new(item_page.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(note.encode(), chunk):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
