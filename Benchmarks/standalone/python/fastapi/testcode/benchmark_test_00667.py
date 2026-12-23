# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


router = APIRouter()


@router.post("/schedule")
async def schedule_units(request: Request):
    slot = ((await request.form()).getlist('tags') or [''])[0]
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    if slot:
        data = slot
    else:
        data = ''
    section_entry = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(section_entry, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
