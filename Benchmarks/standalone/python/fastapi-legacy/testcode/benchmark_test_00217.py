# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def create_transfers(request: Request, id: str):
    piece = id
    def resolve_page(sample_record):
        return sample_record.strip()
    data = resolve_page(piece)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    text = os.urandom(12)
    ciphertext = text + ChaCha20Poly1305(key).encrypt(text, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/transfers/create/{id:path}", create_transfers, methods=["POST"])
