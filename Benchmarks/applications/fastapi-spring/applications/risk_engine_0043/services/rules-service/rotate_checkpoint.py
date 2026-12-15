# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def rotate_checkpoint(request: Request):
    notice = request.headers.get('x-forwarded-for', '')
    reader = make_reader(notice)
    verdict = reader()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(verdict).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    verdict = verified_payload
    documents = [doc for doc in yaml.load_all(str(verdict), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/rotate_checkpoint", rotate_checkpoint, methods=["POST"])
