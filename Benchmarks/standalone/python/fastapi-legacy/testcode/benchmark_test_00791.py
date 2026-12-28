# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
import jsonschema


async def prioritize_registrations(request: Request):
    memo = request.headers.get('accept', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    match {'value': memo}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_part = os.urandom(12)
    ciphertext = sample_part + AESGCM(key).encrypt(sample_part, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
