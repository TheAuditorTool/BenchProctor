# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/jobs/reserve", methods=["POST"])
async def reserve_jobs(request: Request):
    caption = request.query_params.get('id', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = ','.join(map(str.strip, str(caption).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item_strip = os.urandom(16)
    ciphertext = item_strip + AES.new(key, AES.MODE_CBC, iv=item_strip).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
