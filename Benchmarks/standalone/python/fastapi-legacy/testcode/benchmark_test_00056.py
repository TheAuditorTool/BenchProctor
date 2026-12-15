# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse


router = APIRouter()


async def plan_periods(request: Request, id: str):
    path_value = id
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = AES.new(key, AES.MODE_GCM)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/periods/plan/{id:path}", plan_periods, methods=["POST"])
