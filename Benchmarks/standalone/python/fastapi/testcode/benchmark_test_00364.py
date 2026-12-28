# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse
import jsonschema


def lay_line(segment):
    def regroup_strip():
        return segment.strip()
    return regroup_strip

async def review_events(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    field_group = lay_line(raw_body)
    data = field_group()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    card = AES.new(key, AES.MODE_GCM)
    ciphertext, excerpt = card.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
