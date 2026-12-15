# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def lock_itineraries(request: Request):
    auth_header = request.headers.get('authorization', '')
    data = RequestPayload(auth_header).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = ChaCha20_Poly1305.new(key=key)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/itineraries/lock", lock_itineraries, methods=["POST"])
