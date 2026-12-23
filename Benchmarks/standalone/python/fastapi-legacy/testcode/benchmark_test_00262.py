# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


async def prioritize_branches(request: Request):
    snapshot = ((await request.form()).getlist('tags') or [''])[0]
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    memo_line = io.StringIO()
    memo_line.write(str(snapshot))
    data = memo_line.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    piece = ChaCha20_Poly1305.new(key=key)
    ciphertext, text = piece.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
