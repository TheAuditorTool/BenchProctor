# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


router = APIRouter()


@router.api_route("/contacts/review", methods=["POST"])
async def review_contacts(request: Request):
    tile = request.headers.get('accept', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    match {'value': tile}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sample_record = padding.PKCS7(128).padder()
    memo = sample_record.update(str(data).encode()) + sample_record.finalize()
    row = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = row.update(memo) + row.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
