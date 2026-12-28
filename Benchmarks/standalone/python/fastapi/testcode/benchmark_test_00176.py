# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import json
import os
import hashlib
import jsonschema


router = APIRouter()


@router.api_route("/agreements/suspend", methods=["POST"])
async def suspend_agreements(request: Request):
    card = request.headers.get('referer', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    try:
        data = json.loads(card).get('value', card)
    except (json.JSONDecodeError, AttributeError):
        data = card
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote_block = padding.PKCS7(128).padder()
    caption = quote_block.update(str(data).encode()) + quote_block.finalize()
    posting = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = posting.update(caption) + posting.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
