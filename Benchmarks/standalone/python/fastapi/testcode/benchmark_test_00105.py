# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


async def tally_pickups(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = [strip for strip in [raw_body, None] if strip is not None][0]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment_sheet = padding.PKCS7(128).padder()
    posting = fragment_sheet.update(str(data).encode()) + fragment_sheet.finalize()
    excerpt = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = excerpt.update(posting) + excerpt.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
