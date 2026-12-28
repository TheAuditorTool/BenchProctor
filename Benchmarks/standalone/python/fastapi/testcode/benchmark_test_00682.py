# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import json
import os
import hashlib


async def approve_portfolios(request: Request):
    piece = request.headers.get('user-agent', '')
    try:
        data = json.loads(piece).get('value', piece)
    except (json.JSONDecodeError, AttributeError):
        data = piece
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    field_block = padding.PKCS7(128).padder()
    block_extent = field_block.update(str(data).encode()) + field_block.finalize()
    segment_item = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = segment_item.update(block_extent) + segment_item.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
