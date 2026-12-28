# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


router = APIRouter()


async def approve_dispatches(request: Request):
    element = request.headers.get('authorization', '')
    data = '{}'.format(element)
    passage_strip = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(passage_strip, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/dispatches/approve", approve_dispatches, methods=["POST"])
