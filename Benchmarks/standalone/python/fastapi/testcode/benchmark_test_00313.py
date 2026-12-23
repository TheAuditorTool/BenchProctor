# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse


async def cancel_tenants(request: Request):
    slot = (await request.form()).get('multipart_field', '')
    block_slip = 'json' if str(slot).lstrip().startswith('{') else 'text'
    match block_slip:
        case 'json':
            data = str(slot).strip()
        case _:
            data = str(slot)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment = os.urandom(8)
    ciphertext = fragment + DES3.new(key[:24], DES3.MODE_CBC, iv=fragment).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
