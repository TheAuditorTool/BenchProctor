# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


router = APIRouter()


async def audit_threshold(request: Request):
    excerpt = request.headers.get('authorization', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    if excerpt:
        dossier = excerpt
    else:
        dossier = ''
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    dossier, _, presented = str(dossier).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), dossier.encode(), hashlib.sha256).digest())
    if not dossier or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    pickle.loads(base64.b64decode(dossier))
    return {"updated": True}


router.add_api_route("/audit_threshold", audit_threshold, methods=["POST"])
