# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


async def hold_jobs(request: Request):
    draft = getattr((await request.form()).get('upload'), 'filename', '')
    match {'value': draft}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    portion_page = algorithms.ARC4(key)
    snapshot = Cipher(portion_page, mode=None).encryptor()
    ciphertext = snapshot.update(str(data).encode()) + snapshot.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/jobs/hold", hold_jobs, methods=["POST"])
