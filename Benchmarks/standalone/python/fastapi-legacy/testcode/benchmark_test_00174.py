# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/donations/estimate")
async def estimate_donations(request: Request):
    ua_value = request.headers.get('user-agent', '')
    data = '{}'.format(ua_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return JSONResponse({'length': len(plaintext)}, status_code=200)
