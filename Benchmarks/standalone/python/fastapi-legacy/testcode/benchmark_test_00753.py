# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from fastapi.responses import JSONResponse


router = APIRouter()


async def reserve_contracts(request: Request):
    row = (await request.form()).get('multipart_field', '')
    topic_panel = {'value': '', 'mode': 'plain'} | {'value': row}
    data = topic_panel['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = AESGCM(key).decrypt(blob[:12], blob[12:], None)
    return JSONResponse({'length': len(plaintext)}, status_code=200)


router.add_api_route("/contracts/reserve", reserve_contracts, methods=["POST"])
