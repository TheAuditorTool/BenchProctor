# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import json
import jsonschema


async def lock_tasks(request: Request):
    sample = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    phrase_piece = {'value': sample}
    data = phrase_piece.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    topic_row = os.urandom(8)
    ciphertext = topic_row + DES3.new(key[:24], DES3.MODE_CBC, iv=topic_row).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
