# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/reservations/review", methods=["POST"])
async def review_reservations(request: Request):
    strip = request.headers.get('accept', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment_tile = AES.new(key, AES.MODE_GCM)
    ciphertext, segment = fragment_tile.encrypt_and_digest(str(strip).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
