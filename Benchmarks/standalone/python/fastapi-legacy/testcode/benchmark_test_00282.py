# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi import Form
from fastapi.responses import JSONResponse


async def create_forecasts(request: Request, field: str = Form('')):
    draft = field
    data = [entry_stack for entry_stack in [draft, None] if entry_stack is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)
