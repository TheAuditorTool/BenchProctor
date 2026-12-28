# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/wishlists/restore")
async def restore_wishlists(request: Request):
    topic = (await request.form()).get('multipart_field', '')
    heading_sheet = {'value': '', 'mode': 'plain'} | {'value': topic}
    data = heading_sheet['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)
