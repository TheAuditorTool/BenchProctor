# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


router = APIRouter()


@router.post("/summarize")
async def summarize_balances(request: Request):
    clause = request.query_params.get('id', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = '%s' % (clause,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    cell_piece = padding.PKCS7(128).padder()
    slot = cell_piece.update(str(data).encode()) + cell_piece.finalize()
    quote = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = quote.update(slot) + quote.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
