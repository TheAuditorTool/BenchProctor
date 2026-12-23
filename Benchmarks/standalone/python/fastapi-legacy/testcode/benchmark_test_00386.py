# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


router = APIRouter()


@router.api_route("/packages/summarize", methods=["POST"])
async def summarize_packages(request: Request):
    text = request.headers.get('x-custom-header', '')
    data = '%s' % (text,)
    panel_group = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(panel_group, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
