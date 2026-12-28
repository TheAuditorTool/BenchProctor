# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from fastapi.responses import JSONResponse
import os
import hashlib
import re
import jsonschema


router = APIRouter()


async def split_reviews(request: Request):
    card = request.headers.get('referer', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(card), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    element_line = ARC4(key)
    strip = Cipher(element_line, mode=None).encryptor()
    ciphertext = strip.update(str(data).encode()) + strip.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/reviews/split", split_reviews, methods=["POST"])
