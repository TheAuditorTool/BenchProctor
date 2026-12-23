# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/stores/pin")
async def pin_stores(request: Request):
    column = request.headers.get('authorization', '')
    data = str(column).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading_column = ChaCha20_Poly1305.new(key=key)
    ciphertext, paragraph = heading_column.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
