# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def assign_periods(request: Request):
    caption = request.headers.get('host', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    detail_card = list(str(caption).split(','))
    segment = []
    while detail_card:
        segment.append(detail_card.pop(0).strip())
    data = ','.join(segment)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/periods/assign", assign_periods, methods=["POST"])
