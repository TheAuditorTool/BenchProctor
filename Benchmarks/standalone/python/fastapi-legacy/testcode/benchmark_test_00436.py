# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/summarize")
async def summarize_warranties(request: Request):
    page = getattr((await request.form()).get('upload'), 'filename', '')
    data = re.fullmatch(r'(.*)', str(page), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record_field = os.urandom(12)
    ciphertext = record_field + ChaCha20Poly1305(key).encrypt(record_field, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
