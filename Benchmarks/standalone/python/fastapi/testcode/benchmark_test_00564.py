# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LeafletPanel(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/estimate")
async def estimate_badges(request: Request, req: LeafletPanel):
    quote = req.payload
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    clause_tile = os.urandom(12)
    ciphertext = clause_tile + ChaCha20Poly1305(key).encrypt(clause_tile, str(quote).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
