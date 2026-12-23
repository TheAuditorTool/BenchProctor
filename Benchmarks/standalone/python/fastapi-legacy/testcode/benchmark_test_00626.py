# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse


async def reassign_assets(request: Request):
    detail = request.headers.get('user-agent', '')
    data = ','.join(map(str.strip, str(detail).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sheet_page = os.urandom(16)
    ciphertext = sheet_page + AES.new(key, AES.MODE_CBC, iv=sheet_page).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
