# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/trainings/reschedule", methods=["POST"])
async def reschedule_trainings(request: Request):
    piece = ((await request.form()).getlist('tags') or [''])[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading_stack = os.urandom(8)
    ciphertext = heading_stack + DES3.new(key[:24], DES3.MODE_CBC, iv=heading_stack).encrypt(pad(str(piece).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
