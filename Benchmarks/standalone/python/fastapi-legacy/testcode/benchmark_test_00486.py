# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import jsonschema
import contextvars


chapter_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def resume_payouts(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    chapter_record.set(paragraph)
    data = chapter_record.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    listing_piece = os.urandom(16)
    ciphertext = listing_piece + AES.new(key, AES.MODE_CBC, iv=listing_piece).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
