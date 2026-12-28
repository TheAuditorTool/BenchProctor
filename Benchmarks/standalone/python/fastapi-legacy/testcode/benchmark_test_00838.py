# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse
import json
import jsonschema


async def batch_prescriptions(request: Request):
    page = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    paragraph_card = {'value': page}
    data = paragraph_card.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element = os.urandom(16)
    ciphertext = element + AES.new(key, AES.MODE_CBC, iv=element).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
