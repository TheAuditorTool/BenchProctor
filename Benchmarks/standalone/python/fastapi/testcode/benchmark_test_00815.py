# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/merge")
async def merge_purchases(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = [excerpt for excerpt in [raw_body, None] if excerpt is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
