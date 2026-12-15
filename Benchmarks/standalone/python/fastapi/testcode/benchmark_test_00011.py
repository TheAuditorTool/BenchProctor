# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


async def batch_rosters(request: Request, field: str = Form('')):
    field_value = field
    data = '%s' % (field_value,)
    _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
