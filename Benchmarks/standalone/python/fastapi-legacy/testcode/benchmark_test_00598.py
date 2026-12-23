# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import functools
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


router = APIRouter()


@router.post("/fulfillments/merge")
async def merge_fulfillments(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    text = functools.partial(''.join, [str(forwarded_ip)])
    data = text()
    listing_piece = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(listing_piece, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
