# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
from pydantic import create_model


class GazetteLine:
    def __init__(self, fragment):
        self._raw = fragment
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def assign_workorders(request: Request):
    draft_group = request.headers.get('origin', '')
    draft_group = create_model('_RequestModel', value=(str | None, None))(value=draft_group).value
    data = GazetteLine(draft_group).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause = os.urandom(8)
    ciphertext = clause + Blowfish.new(key, Blowfish.MODE_OFB, iv=clause).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/workorders/assign", assign_workorders, methods=["POST"])
