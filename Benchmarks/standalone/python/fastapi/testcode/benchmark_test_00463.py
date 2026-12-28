# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/activate")
async def activate_lots(request: Request):
    posting = request.headers.get('user-agent', '')
    try:
        data = json.loads(posting).get('value', posting)
    except (json.JSONDecodeError, AttributeError):
        data = posting
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_leaf = os.urandom(12)
    ciphertext = detail_leaf + ChaCha20Poly1305(key).encrypt(detail_leaf, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
