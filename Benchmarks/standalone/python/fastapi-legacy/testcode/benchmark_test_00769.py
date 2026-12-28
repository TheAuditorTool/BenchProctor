# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse


async def close_rosters(request: Request):
    tile = (await request.form()).get('multipart_field', '')
    memo_line = {'value': tile}
    data = memo_line.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample = os.urandom(8)
    ciphertext = sample + DES3.new(key[:24], DES3.MODE_CBC, iv=sample).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
