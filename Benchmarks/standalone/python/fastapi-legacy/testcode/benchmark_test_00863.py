# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/batch")
async def batch_discounts(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    match {'value': forwarded_ip}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + AESGCM(key).encrypt(nonce, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
