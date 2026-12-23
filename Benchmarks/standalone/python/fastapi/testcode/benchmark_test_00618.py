# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


async def update_donations(request: Request, field: str = Form('')):
    listing = field
    excerpt_batch = []
    for slot in str(listing).split(','):
        excerpt_batch.append(slot.strip())
    data = ','.join(excerpt_batch)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment = AES.new(key, AES.MODE_GCM)
    ciphertext, clause = fragment.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/donations/update", update_donations, methods=["POST"])
