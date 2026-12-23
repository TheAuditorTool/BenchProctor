# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


async def resume_registrations(request: Request):
    quote = (await request.form()).get('multipart_field', '')
    clause_slip = 'json' if str(quote).lstrip().startswith('{') else 'text'
    match clause_slip:
        case 'json':
            data = str(quote).strip()
        case _:
            data = str(quote)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment = ChaCha20_Poly1305.new(key=key)
    ciphertext, section = fragment.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
