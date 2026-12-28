# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from fastapi.responses import JSONResponse
import os
import hashlib


async def close_packages(request: Request):
    topic = (request.headers.getlist('x-tag') or [''])[0]
    note_unit = str(topic).split(',')
    data = ' '.join(note_unit)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page = algorithms.ARC4(key)
    sample = Cipher(page, mode=None).encryptor()
    ciphertext = sample.update(str(data).encode()) + sample.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
