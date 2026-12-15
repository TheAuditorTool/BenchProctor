# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/balances/close", methods=["POST"])
async def close_balances(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    def values(item):
        yield item
    data = next(values(cookie_value))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + AESGCM(key).encrypt(nonce, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
