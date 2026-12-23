# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse


async def estimate_periods(request: Request):
    paragraph = request.headers.get('user-agent', '')
    data = ','.join(map(str.strip, str(paragraph).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    passage_sheet = os.urandom(8)
    ciphertext = passage_sheet + DES3.new(key[:24], DES3.MODE_CBC, iv=passage_sheet).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
