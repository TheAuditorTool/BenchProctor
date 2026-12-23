# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/track")
async def track_packages(request: Request):
    listing = request.headers.get('x-custom-header', '')
    data = str(listing).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_card = os.urandom(8)
    ciphertext = detail_card + DES3.new(key[:24], DES3.MODE_CBC, iv=detail_card).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
