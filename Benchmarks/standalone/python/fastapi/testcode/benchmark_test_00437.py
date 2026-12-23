# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
import re


router = APIRouter()


@router.post("/submit")
async def submit_vehicles(request: Request):
    section = getattr((await request.form()).get('upload'), 'filename', '')
    data = re.fullmatch(r'(.*)', str(section), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page_panel = padding.PKCS7(128).padder()
    clause = page_panel.update(str(data).encode()) + page_panel.finalize()
    sample = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = sample.update(clause) + sample.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
