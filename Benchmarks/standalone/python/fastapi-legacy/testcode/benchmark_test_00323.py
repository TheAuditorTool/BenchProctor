# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from fastapi.responses import JSONResponse
import functools
import jsonschema


router = APIRouter()


async def reopen_tickets(request: Request):
    element = request.query_params.get('id', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    row_lot = functools.partial(''.join, [str(element)])
    data = row_lot()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    tile = os.urandom(8)
    ciphertext = tile + Blowfish.new(key, Blowfish.MODE_OFB, iv=tile).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/tickets/reopen", reopen_tickets, methods=["POST"])
