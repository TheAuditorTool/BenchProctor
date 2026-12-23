# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


async def rate_batches(request: Request):
    detail = request.headers.get('x-custom-header', '')
    data = str(detail)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    text_record = padding.PKCS7(128).padder()
    snapshot = text_record.update(str(data).encode()) + text_record.finalize()
    piece = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = piece.update(snapshot) + piece.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/batches/rate", rate_batches, methods=["POST"])
