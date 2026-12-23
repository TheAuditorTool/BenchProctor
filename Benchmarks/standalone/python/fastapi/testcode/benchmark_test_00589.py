# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


class LeafletPart(BaseModel):
    payload: str = ''

async def show_expenses(request: Request, req: LeafletPart):
    listing = req.payload
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    tile_entry = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(tile_entry, DES.MODE_ECB).encrypt(pad(str(listing).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
