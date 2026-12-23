# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.post("/approve")
async def approve_stores(request: Request):
    paragraph = ((await request.form()).getlist('tags') or [''])[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    snapshot_entry = io.StringIO()
    snapshot_entry.write(str(paragraph))
    data = snapshot_entry.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    piece = os.urandom(8)
    ciphertext = piece + DES3.new(key[:24], DES3.MODE_CBC, iv=piece).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
