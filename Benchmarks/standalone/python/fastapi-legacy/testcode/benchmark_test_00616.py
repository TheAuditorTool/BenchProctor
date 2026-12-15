# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def estimate_appointments(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_value.set(cookie_value)
    data = _request_value.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + DES3.new(key[:24], DES3.MODE_CBC, iv=iv).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/appointments/estimate", estimate_appointments, methods=["POST"])
