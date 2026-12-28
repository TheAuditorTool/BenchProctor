# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


router = APIRouter()


@router.api_route("/estimates/reassign", methods=["POST"])
async def reassign_estimates(request: Request):
    element = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    unfold_tile = lambda field_line: field_line.strip()
    data = unfold_tile(element)
    tile = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(tile, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
