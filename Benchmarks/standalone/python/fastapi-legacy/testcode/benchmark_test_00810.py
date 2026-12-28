# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


router = APIRouter()


async def pin_inspections(request: Request):
    topic = (await request.form()).get('multipart_field', '')
    column_block = {'value': topic}
    data = column_block.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page = ChaCha20_Poly1305.new(key=key)
    ciphertext, tile = page.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/inspections/pin", pin_inspections, methods=["POST"])
