# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import io


router = APIRouter()


async def schedule_projects(request: Request):
    auth_header = request.headers.get('authorization', '')
    buffer = io.StringIO()
    buffer.write(str(auth_header))
    data = buffer.getvalue()
    _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/projects/schedule", schedule_projects, methods=["POST"])
