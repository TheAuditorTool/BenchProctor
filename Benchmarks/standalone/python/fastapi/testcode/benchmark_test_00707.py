# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse


router = APIRouter()


async def reopen_patients(request: Request):
    piece = (await request.form()).get('multipart_field', '')
    data = f'{piece!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card_lot = os.urandom(8)
    ciphertext = card_lot + Blowfish.new(key, Blowfish.MODE_OFB, iv=card_lot).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/patients/reopen", reopen_patients, methods=["POST"])
