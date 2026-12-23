# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


router = APIRouter()


@router.post("/track")
async def track_collections(request: Request):
    listing = request.headers.get('accept', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    data = listing if listing else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt_entry = padding.PKCS7(128).padder()
    fragment = excerpt_entry.update(str(data).encode()) + excerpt_entry.finalize()
    sample = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = sample.update(fragment) + sample.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
