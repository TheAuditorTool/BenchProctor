# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import re
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/dispatches/estimate")
async def estimate_dispatches(request: Request):
    portion_stack = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    portion_stack = create_model('_RequestModel', value=(str | None, None))(value=portion_stack).value
    data = re.fullmatch(r'(.*)', str(portion_stack), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause_slip = os.urandom(8)
    ciphertext = clause_slip + DES3.new(key[:24], DES3.MODE_CBC, iv=clause_slip).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
