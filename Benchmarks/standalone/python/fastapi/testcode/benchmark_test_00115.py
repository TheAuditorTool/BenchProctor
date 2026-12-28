# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/pause")
async def pause_teams(request: Request):
    strip = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = str(strip)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)
