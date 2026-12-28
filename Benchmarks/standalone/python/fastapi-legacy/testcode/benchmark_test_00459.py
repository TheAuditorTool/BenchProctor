# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def schedule_contracts(request: Request):
    page = request.headers.get('referer', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_slip = AES.new(key, AES.MODE_GCM)
    ciphertext, topic = detail_slip.encrypt_and_digest(str(page).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/contracts/schedule", schedule_contracts, methods=["POST"])
