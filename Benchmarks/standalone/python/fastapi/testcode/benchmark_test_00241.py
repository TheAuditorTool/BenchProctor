# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse
from pydantic import create_model


async def plan_carriers(request: Request):
    card = ((await request.form()).getlist('tags') or [''])[0]
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause_strip = os.urandom(16)
    ciphertext = clause_strip + AES.new(key, AES.MODE_CBC, iv=clause_strip).encrypt(pad(str(card).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
