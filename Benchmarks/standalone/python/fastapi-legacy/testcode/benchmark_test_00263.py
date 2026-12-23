# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import os
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.post("/resume")
async def resume_units(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    snapshot = functools.partial(''.join, [str(forwarded_ip)])
    data = snapshot()
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
