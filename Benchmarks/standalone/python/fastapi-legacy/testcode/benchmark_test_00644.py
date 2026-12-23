# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


@router.post("/assign")
async def assign_shipments(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    data = str(forwarded_ip).replace('\x00', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    column = algorithms.ARC4(key)
    record_block = Cipher(column, mode=None).encryptor()
    ciphertext = record_block.update(str(data).encode()) + record_block.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
