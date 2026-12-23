# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi import Form
from fastapi.responses import JSONResponse


async def lock_timesheets(request: Request, field: str = Form('')):
    sample = field
    item_tile = []
    for section in str(sample).split(','):
        item_tile.append(section.strip())
    data = ','.join(item_tile)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    listing = os.urandom(8)
    ciphertext = listing + DES3.new(key[:24], DES3.MODE_CBC, iv=listing).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
