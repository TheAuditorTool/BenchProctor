# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import functools
import jsonschema


router = APIRouter()


@router.api_route("/installments/split", methods=["POST"])
async def split_installments(request: Request):
    topic = request.query_params.get('id', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    slot_batch = functools.partial(''.join, [str(topic)])
    data = slot_batch()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page = os.urandom(16)
    ciphertext = page + AES.new(key, AES.MODE_CBC, iv=page).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
