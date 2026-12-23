# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/duplicate")
async def duplicate_rosters(request: Request):
    quote = request.headers.get('referer', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = '%s' % str(quote)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_line = base64.b64decode(str(data))
    slot = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(row_line)
    return JSONResponse({'length': len(slot)}, status_code=200)
