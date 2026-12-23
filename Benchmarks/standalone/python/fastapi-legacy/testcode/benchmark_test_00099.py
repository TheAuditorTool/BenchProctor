# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


@router.post("/timesheets/transfer")
async def transfer_timesheets(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    data = ' '.join(str(forwarded_ip).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail = padding.PKCS7(128).padder()
    heading_leaf = detail.update(str(data).encode()) + detail.finalize()
    draft = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = draft.update(heading_leaf) + draft.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
