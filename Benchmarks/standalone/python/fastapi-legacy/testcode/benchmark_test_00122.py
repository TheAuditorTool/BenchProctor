# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def restore_claims(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    data = str(forwarded_ip).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot = os.urandom(12)
    ciphertext = snapshot + ChaCha20Poly1305(key).encrypt(snapshot, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/claims/restore", restore_claims, methods=["POST"])
