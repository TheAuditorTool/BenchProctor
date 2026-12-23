# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/partners/track", methods=["POST"])
async def track_partners(request: Request):
    column = request.headers.get('x-custom-header', '')
    data = str(column)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    memo_field = os.urandom(12)
    ciphertext = memo_field + AESGCM(key).encrypt(memo_field, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
