# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
import jsonschema


async def suspend_milestones(request: Request):
    detail_strip = request.headers.get('accept', '')
    _request_doc = {'value': detail_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail_strip = _request_doc['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    phrase_unit = os.urandom(8)
    ciphertext = phrase_unit + Blowfish.new(key, Blowfish.MODE_OFB, iv=phrase_unit).encrypt(str(detail_strip).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
