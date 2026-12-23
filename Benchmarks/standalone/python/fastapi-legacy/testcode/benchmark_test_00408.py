# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/installments/detail")
async def detail_installments(request: Request):
    content_column = request.headers.get('user-agent', '')
    column = 'json' if str(content_column).lstrip().startswith('{') else 'text'
    match column:
        case 'json':
            data = str(content_column).strip()
        case _:
            data = str(content_column)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot = os.urandom(8)
    ciphertext = snapshot + Blowfish.new(key, Blowfish.MODE_OFB, iv=snapshot).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
