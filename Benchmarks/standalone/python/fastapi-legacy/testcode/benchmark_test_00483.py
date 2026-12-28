# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


router = APIRouter()


@router.post("/create")
async def create_rewards(request: Request):
    sample = request.headers.get('origin', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    chunk_field = 'json' if str(sample).lstrip().startswith('{') else 'text'
    match chunk_field:
        case 'json':
            data = str(sample).strip()
        case _:
            data = str(sample)
    row = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(row, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
