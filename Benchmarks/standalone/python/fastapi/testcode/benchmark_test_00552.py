# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
from pydantic import create_model


class FolioRow:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def pause_menus(request: Request):
    card_unit = request.headers.get('origin', '')
    card_unit = create_model('_RequestModel', value=(str | None, None))(value=card_unit).value
    data = FolioRow(card_unit).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment = os.urandom(16)
    ciphertext = fragment + AES.new(key, AES.MODE_CBC, iv=fragment).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/menus/pause", pause_menus, methods=["POST"])
