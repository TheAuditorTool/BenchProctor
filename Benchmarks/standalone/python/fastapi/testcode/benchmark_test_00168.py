# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi import Form
from fastapi.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def summarize_estimates(request: Request, field: str = Form('')):
    field_value = field
    reader = make_reader(field_value)
    data = reader()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + AESGCM(key).encrypt(nonce, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/estimates/summarize", summarize_estimates, methods=["POST"])
