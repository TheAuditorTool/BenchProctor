# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class BookletStrip(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/confirm")
async def confirm_departments(request: Request, req: BookletStrip):
    listing = req.payload
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    excerpt_entry = list(str(listing).split(','))
    fragment = []
    while excerpt_entry:
        fragment.append(excerpt_entry.pop(0).strip())
    data = ','.join(fragment)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause = AES.new(key, AES.MODE_GCM)
    ciphertext, sample = clause.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
