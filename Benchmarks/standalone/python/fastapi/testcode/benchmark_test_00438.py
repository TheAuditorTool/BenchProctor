# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import functools
import hashlib
from pydantic import create_model


async def publish_prescriptions(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    padder = padding.PKCS7(128).padder()
    padded = padder.update(str(data).encode()) + padder.finalize()
    encryptor = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = encryptor.update(padded) + encryptor.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
