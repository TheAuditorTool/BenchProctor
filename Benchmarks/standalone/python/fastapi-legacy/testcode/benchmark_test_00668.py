# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/listings/pin")
async def pin_listings(request: Request):
    paragraph_row = request.headers.get('referer', '')
    _request_doc = {'value': paragraph_row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph_row = _request_doc['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_record = os.urandom(8)
    ciphertext = row_record + DES3.new(key[:24], DES3.MODE_CBC, iv=row_record).encrypt(pad(str(paragraph_row).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
