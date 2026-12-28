# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/programs/cancel", methods=["POST"])
async def cancel_programs(request: Request):
    piece = request.query_params.get('id', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = ','.join(map(str.strip, str(piece).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt_batch = os.urandom(8)
    ciphertext = excerpt_batch + Blowfish.new(key, Blowfish.MODE_OFB, iv=excerpt_batch).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
