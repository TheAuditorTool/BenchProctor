# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


class CasebookLot(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/reconcile")
async def reconcile_lessons(request: Request, req: CasebookLot):
    element = req.payload
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    if element:
        data = element
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    paragraph_column = algorithms.ARC4(key)
    sentence_line = Cipher(paragraph_column, mode=None).encryptor()
    ciphertext = sentence_line.update(str(data).encode()) + sentence_line.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
