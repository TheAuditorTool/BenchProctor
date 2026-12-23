# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from fastapi import Form
from fastapi.responses import JSONResponse


async def restore_tenants(request: Request, field: str = Form('')):
    paragraph = field
    data = [row_lot for row_lot in [paragraph, None] if row_lot is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return JSONResponse({'length': len(plaintext)}, status_code=200)
