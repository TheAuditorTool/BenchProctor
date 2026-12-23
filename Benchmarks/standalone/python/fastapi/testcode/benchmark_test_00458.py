# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/suspend")
async def suspend_forecasts(request: Request):
    sample = request.headers.get('x-custom-header', '')
    data = str(sample).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_sheet = os.urandom(16)
    ciphertext = detail_sheet + AES.new(key, AES.MODE_CBC, iv=detail_sheet).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
