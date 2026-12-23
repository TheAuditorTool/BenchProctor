# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
import jsonschema
import contextvars


roster_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def split_receipts(request: Request):
    piece = (await request.body()).decode('utf-8')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    roster_record.set(piece)
    data = roster_record.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    piece_block = os.urandom(8)
    ciphertext = piece_block + Blowfish.new(key, Blowfish.MODE_OFB, iv=piece_block).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
