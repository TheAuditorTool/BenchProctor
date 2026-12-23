# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from fastapi.responses import JSONResponse
import os
import hashlib


router = APIRouter()


async def unlock_articles(request: Request):
    sample = (await request.form()).get('multipart_field', '')
    def restate_strip(fragment_panel):
        return fragment_panel.strip()
    data = restate_strip(sample)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    listing = ARC4(key)
    fragment = Cipher(listing, mode=None).encryptor()
    ciphertext = fragment.update(str(data).encode()) + fragment.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/articles/unlock", unlock_articles, methods=["POST"])
