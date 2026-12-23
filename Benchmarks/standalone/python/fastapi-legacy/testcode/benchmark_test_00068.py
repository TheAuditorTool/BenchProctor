# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/benefits/schedule", methods=["POST"])
async def schedule_benefits(request: Request):
    snapshot = request.headers.get('authorization', '')
    data = str(snapshot).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    tile_stack = os.urandom(8)
    ciphertext = tile_stack + Blowfish.new(key, Blowfish.MODE_OFB, iv=tile_stack).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
