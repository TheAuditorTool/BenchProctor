# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import re


async def submit_bids(request: Request, field: str = Form('')):
    field_value = field
    data = re.fullmatch(r'(.*)', str(field_value), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
