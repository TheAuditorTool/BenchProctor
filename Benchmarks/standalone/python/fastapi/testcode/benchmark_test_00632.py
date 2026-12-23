# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def merge_vehicles(request: Request):
    fragment = request.headers.get('x-forwarded-for', '')
    data = f'{fragment!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    part_extent = os.urandom(12)
    ciphertext = part_extent + AESGCM(key).encrypt(part_extent, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/vehicles/merge", merge_vehicles, methods=["POST"])
