# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/shifts/reassign")
async def reassign_shifts(request: Request, req: UserInput):
    json_value = req.payload
    entry = str(json_value).split(',')
    data = ' '.join(entry)
    content_leaf = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not content_leaf:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, fragment = str(data).rpartition('.')
    notice = base64.urlsafe_b64encode(hmac.new(content_leaf.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(fragment.encode(), notice):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
