# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/unlock")
async def unlock_guests(request: Request):
    topic = (request.headers.getlist('x-tag') or [''])[0]
    data = '{}'.format(topic)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    segment_entry = os.urandom(8)
    ciphertext = segment_entry + Blowfish.new(key, Blowfish.MODE_OFB, iv=segment_entry).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
