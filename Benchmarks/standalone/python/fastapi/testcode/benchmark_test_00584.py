# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from fastapi import Form
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


async def finalize_stores(request: Request, field: str = Form('')):
    quote = field
    data = '{}'.format(quote)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    posting_item = ARC4(key)
    sample = Cipher(posting_item, mode=None).encryptor()
    ciphertext = sample.update(str(data).encode()) + sample.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/stores/finalize", finalize_stores, methods=["POST"])
