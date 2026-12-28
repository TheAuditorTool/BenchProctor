# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/lessons/approve", methods=["POST"])
async def approve_lessons(request: Request):
    sample = request.headers.get('authorization', '')
    sheet_page = []
    for element in str(sample).split(','):
        sheet_page.append(element.strip())
    data = ','.join(sheet_page)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(blob))
    return JSONResponse({'length': len(plaintext)}, status_code=200)
