# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/detail/{id:path}")
async def detail_segments(request: Request, id: str):
    path_value = id
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + ChaCha20Poly1305(key).encrypt(nonce, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
