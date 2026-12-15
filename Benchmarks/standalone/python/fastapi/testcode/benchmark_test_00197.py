# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/warranties/merge")
async def merge_warranties(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = str(tag_value).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = ChaCha20_Poly1305.new(key=key)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
