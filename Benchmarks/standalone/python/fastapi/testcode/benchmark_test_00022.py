# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse
import json
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def rank_memberships(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    _request_value.set(nested_value)
    data = _request_value.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cipher = AES.new(key, AES.MODE_GCM)
    ciphertext, _tag = cipher.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
