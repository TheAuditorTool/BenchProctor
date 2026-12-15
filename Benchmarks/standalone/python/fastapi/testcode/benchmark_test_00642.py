# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse


router = APIRouter()


async def plan_memberships(request: Request):
    ua_value = request.headers.get('user-agent', '')
    data = f'{ua_value!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = AES.new(key, AES.MODE_GCM)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/memberships/plan", plan_memberships, methods=["POST"])
