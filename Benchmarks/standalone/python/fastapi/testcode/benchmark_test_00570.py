# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


router = APIRouter()


@router.post("/receipts/transfer/{id:path}")
async def transfer_receipts(request: Request, id: str):
    sample = id
    data = ','.join(map(str.strip, str(sample).split(',')))
    page_column = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(page_column, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
