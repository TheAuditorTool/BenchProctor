# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/settle")
async def settle_forecasts(request: Request):
    page = request.headers.get('authorization', '')
    chunk_block = []
    for element in str(page).split(','):
        chunk_block.append(element.strip())
    data = ','.join(chunk_block)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)
