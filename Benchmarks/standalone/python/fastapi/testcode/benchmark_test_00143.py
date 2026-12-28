# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class DossierSlip(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/reservations/rank")
async def rank_reservations(request: Request, req: DossierSlip):
    excerpt = req.payload
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = '%s' % (excerpt,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page_column = os.urandom(12)
    ciphertext = page_column + AESGCM(key).encrypt(page_column, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
