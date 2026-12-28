# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse
import re
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/workorders/pause")
async def pause_workorders(request: Request):
    posting = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause_panel = ChaCha20_Poly1305.new(key=key)
    ciphertext, segment = clause_panel.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
