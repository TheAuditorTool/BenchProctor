# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/summarize")
async def summarize_leases(request: Request):
    row = request.headers.get('authorization', '')
    data = '{}'.format(row)
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
