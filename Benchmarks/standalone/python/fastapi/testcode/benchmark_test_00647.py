# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/prioritize")
async def prioritize_accounts(request: Request):
    clause = request.query_params.get('id', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = '%s' % (clause,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_strip = os.urandom(12)
    ciphertext = detail_strip + AESGCM(key).encrypt(detail_strip, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
