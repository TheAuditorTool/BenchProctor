# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def build_schedule(request: Request):
    headline = request.headers.get('authorization', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    reader = make_reader(headline)
    bulletin = reader()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    bulletin, _, presented = str(bulletin).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), bulletin.encode(), hashlib.sha256).digest())
    if not bulletin or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(bulletin), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/build_schedule")(build_schedule)
