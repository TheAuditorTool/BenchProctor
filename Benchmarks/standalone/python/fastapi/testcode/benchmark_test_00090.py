# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/quotes/assign")
async def assign_quotes(request: Request):
    sample = ((await request.form()).getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    if sample:
        data = sample
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cell_entry = os.urandom(12)
    ciphertext = cell_entry + AESGCM(key).encrypt(cell_entry, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
