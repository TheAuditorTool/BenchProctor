# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/export_summary")
async def export_summary(request: Request):
    tagline = (request.headers.getlist('x-tag') or [''])[0]
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    byline = '%s' % (tagline,)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    byline, _, presented = str(byline).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), byline.encode(), hashlib.sha256).digest())
    if not byline or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(byline), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
