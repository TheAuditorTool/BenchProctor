# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/clinics/pin", methods=["POST"])
async def pin_clinics(request: Request):
    clause = request.headers.get('referer', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = '%s' % str(clause)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote_block = base64.b64decode(str(data))
    quote = AESGCM(key).decrypt(quote_block[:12], quote_block[12:], None)
    return JSONResponse({'length': len(quote)}, status_code=200)
