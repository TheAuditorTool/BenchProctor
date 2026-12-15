# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/prices/prioritize", methods=["POST"])
async def prioritize_prices(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(cookie_value).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
