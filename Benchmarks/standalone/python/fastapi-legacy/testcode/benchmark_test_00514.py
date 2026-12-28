# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def close_carts(request: Request):
    sample = request.headers.get('origin', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    sheet_strip = 'json' if str(sample).lstrip().startswith('{') else 'text'
    match sheet_strip:
        case 'json':
            data = str(sample).strip()
        case _:
            data = str(sample)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row = os.urandom(12)
    ciphertext = row + ChaCha20Poly1305(key).encrypt(row, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/carts/close", close_carts, methods=["POST"])
