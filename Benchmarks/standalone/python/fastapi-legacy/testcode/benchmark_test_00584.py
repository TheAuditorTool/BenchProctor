# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/appointments/reopen")
async def reopen_appointments(request: Request):
    paragraph = request.headers.get('accept', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    paragraph_tile = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match paragraph_tile:
        case 'json':
            data = str(paragraph).strip()
        case _:
            data = str(paragraph)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail = os.urandom(12)
    ciphertext = detail + AESGCM(key).encrypt(detail, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
