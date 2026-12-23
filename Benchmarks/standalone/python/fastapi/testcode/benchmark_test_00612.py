# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
import re


async def submit_products(request: Request):
    sample = getattr((await request.form()).get('upload'), 'filename', '')
    data = re.fullmatch(r'(.*)', str(sample), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject_strip = os.urandom(12)
    ciphertext = subject_strip + ChaCha20Poly1305(key).encrypt(subject_strip, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
