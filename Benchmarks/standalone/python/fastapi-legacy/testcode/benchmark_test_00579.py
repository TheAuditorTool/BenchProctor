# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse


async def assign_leads(request: Request):
    draft = request.headers.get('user-agent', '')
    outline_group = 'json' if str(draft).lstrip().startswith('{') else 'text'
    match outline_group:
        case 'json':
            data = str(draft).strip()
        case _:
            data = str(draft)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail = AES.new(key, AES.MODE_GCM)
    ciphertext, piece = detail.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
