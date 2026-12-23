# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse


async def create_contracts(request: Request):
    listing = (await request.form()).get('multipart_field', '')
    def convert_group(caption_column):
        return caption_column.strip()
    data = convert_group(listing)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment = os.urandom(12)
    ciphertext = fragment + ChaCha20Poly1305(key).encrypt(fragment, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
