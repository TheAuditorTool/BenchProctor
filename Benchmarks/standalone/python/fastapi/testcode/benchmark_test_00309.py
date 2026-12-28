# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/bookings/plan")
async def plan_bookings(request: Request):
    strip = (await request.form()).get('multipart_field', '')
    data = f'{strip!s}'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    segment_piece = ChaCha20_Poly1305.new(key=key)
    ciphertext, excerpt = segment_piece.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
