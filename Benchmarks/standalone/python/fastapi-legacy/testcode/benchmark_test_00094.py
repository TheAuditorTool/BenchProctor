# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi import Form
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


async def plan_packages(request: Request, field: str = Form('')):
    field_value = field
    match {'value': field_value}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    padder = padding.PKCS7(128).padder()
    padded = padder.update(str(data).encode()) + padder.finalize()
    encryptor = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = encryptor.update(padded) + encryptor.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/packages/plan", plan_packages, methods=["POST"])
