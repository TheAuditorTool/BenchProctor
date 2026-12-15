# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_contracts(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = str(tag_value)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
