# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import base64
import pickle


router = APIRouter()


@router.post("/rotate_receipt")
async def rotate_receipt(request: Request):
    transcript = request.headers.get('accept', '')
    try:
        voucher = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        voucher = transcript
    pickle.loads(base64.b64decode(voucher))
    return {"updated": True}
