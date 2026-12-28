# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def duplicate_carriers(request: Request):
    strip = request.headers.get('host', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(strip))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)


router.add_api_route("/carriers/duplicate", duplicate_carriers, methods=["POST"])
