# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


router = APIRouter()


@router.api_route("/assets/hold", methods=["POST"])
async def hold_assets(request: Request):
    title = request.headers.get('accept', '')
    data = '{}'.format(title)
    text_record = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not text_record:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, fragment = str(data).rpartition('.')
    notice = base64.urlsafe_b64encode(hmac.new(text_record.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(fragment.encode(), notice):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
