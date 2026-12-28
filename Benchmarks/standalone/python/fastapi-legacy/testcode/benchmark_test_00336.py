# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def extend_partners(request: Request):
    page = request.query_params.get('id', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    if page:
        data = page
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    listing_piece = os.urandom(8)
    ciphertext = listing_piece + Blowfish.new(key, Blowfish.MODE_OFB, iv=listing_piece).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/partners/extend", extend_partners, methods=["POST"])
