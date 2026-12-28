# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LeafletTile(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/projects/plan")
async def plan_projects(request: Request, req: LeafletTile):
    memo = req.payload
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    if memo:
        data = memo
    else:
        data = ''
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote_record = os.urandom(12)
    ciphertext = quote_record + AESGCM(key).encrypt(quote_record, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
