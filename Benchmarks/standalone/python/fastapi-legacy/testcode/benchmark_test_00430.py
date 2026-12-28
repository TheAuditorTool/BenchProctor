# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


async def submit_venues(request: Request):
    page = (request.headers.getlist('x-tag') or [''])[0]
    data = '{}'.format(page)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    topic_leaf = ChaCha20_Poly1305.new(key=key)
    ciphertext, element = topic_leaf.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
