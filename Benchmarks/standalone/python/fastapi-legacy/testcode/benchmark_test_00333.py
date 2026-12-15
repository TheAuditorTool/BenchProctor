# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/loans/review")
async def review_loans(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    data = re.fullmatch(r'(.*)', str(forwarded_ip), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
