# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import jsonschema


def restate_extent(card):
    def assemble_sheet():
        return card.strip()
    return assemble_sheet

router = APIRouter()


@router.post("/reviews/review")
async def review_reviews(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    segment_record = restate_extent(raw_body)
    data = segment_record()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    caption = os.urandom(8)
    ciphertext = caption + DES3.new(key[:24], DES3.MODE_CBC, iv=caption).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
