# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse


router = APIRouter()


async def track_deposits(request: Request):
    slot = getattr((await request.form()).get('upload'), 'filename', '')
    data = f'{slot!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item_strip = os.urandom(8)
    ciphertext = item_strip + Blowfish.new(key, Blowfish.MODE_OFB, iv=item_strip).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/deposits/track", track_deposits, methods=["POST"])
