# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


variant_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/bookings/publish")
async def publish_bookings(request: Request):
    draft = ((await request.form()).getlist('tags') or [''])[0]
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    variant_unit.set(draft)
    data = variant_unit.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sentence_line = os.urandom(12)
    ciphertext = sentence_line + ChaCha20Poly1305(key).encrypt(sentence_line, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
