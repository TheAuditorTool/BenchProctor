# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from fastapi.responses import JSONResponse
import os
import hashlib


async def summarize_packages(request: Request):
    quote = request.headers.get('x-forwarded-for', '')
    data = f'{quote!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element_field = ARC4(key)
    fragment = Cipher(element_field, mode=None).encryptor()
    ciphertext = fragment.update(str(data).encode()) + fragment.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
