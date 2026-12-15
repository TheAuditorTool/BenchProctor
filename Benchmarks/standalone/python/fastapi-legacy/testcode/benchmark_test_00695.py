# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/tally")
async def tally_prescriptions(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
