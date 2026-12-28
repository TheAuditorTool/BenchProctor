# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from fastapi.responses import JSONResponse
import os
import hashlib
import re


async def tally_credits(request: Request):
    page = getattr((await request.form()).get('upload'), 'filename', '')
    data = re.fullmatch(r'(.*)', str(page), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    phrase_item = algorithms.ARC4(key)
    clause_extent = Cipher(phrase_item, mode=None).encryptor()
    ciphertext = clause_extent.update(str(data).encode()) + clause_extent.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
