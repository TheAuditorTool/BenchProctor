# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def reschedule_shifts(request: Request):
    piece = request.headers.get('host', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(piece))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return JSONResponse({'length': len(plaintext)}, status_code=200)


router.add_api_route("/shifts/reschedule", reschedule_shifts, methods=["POST"])
