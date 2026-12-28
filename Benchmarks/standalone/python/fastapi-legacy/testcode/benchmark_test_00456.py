# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def transfer_programs(request: Request):
    tile = (request.headers.getlist('x-tag') or [''])[0]
    slot_part = str(tile).split(',')
    data = ' '.join(slot_part)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/programs/transfer", transfer_programs, methods=["POST"])
