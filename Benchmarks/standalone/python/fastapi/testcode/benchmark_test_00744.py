# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/collections/notify", methods=["POST"])
async def notify_collections(request: Request, field: str = Form('')):
    listing = field
    data = '{}'.format(listing)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
