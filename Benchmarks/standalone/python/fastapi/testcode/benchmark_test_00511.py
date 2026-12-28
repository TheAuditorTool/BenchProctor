# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
import re
import jsonschema


async def rate_tickets(request: Request):
    posting = request.headers.get('referer', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_sheet = os.urandom(12)
    ciphertext = detail_sheet + AESGCM(key).encrypt(detail_sheet, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
