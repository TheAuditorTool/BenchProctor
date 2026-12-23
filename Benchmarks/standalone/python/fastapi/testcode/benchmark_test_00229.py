# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/summarize")
async def summarize_rosters(request: Request):
    fragment = getattr((await request.form()).get('upload'), 'filename', '')
    data = f'{fragment!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause_slip = ChaCha20_Poly1305.new(key=key)
    ciphertext, sample = clause_slip.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
