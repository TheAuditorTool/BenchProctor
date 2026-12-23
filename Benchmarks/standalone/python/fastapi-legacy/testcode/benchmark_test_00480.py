# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


router = APIRouter()


async def track_portfolios(request: Request):
    draft = request.headers.get('accept', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    detail_extent = 'json' if str(draft).lstrip().startswith('{') else 'text'
    match detail_extent:
        case 'json':
            data = str(draft).strip()
        case _:
            data = str(draft)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail = algorithms.ARC4(key)
    paragraph = Cipher(detail, mode=None).encryptor()
    ciphertext = paragraph.update(str(data).encode()) + paragraph.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/portfolios/track", track_portfolios, methods=["POST"])
