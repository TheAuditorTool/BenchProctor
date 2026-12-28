# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/merge")
async def merge_grants(request: Request):
    sample = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    settle_row = lambda fragment_slip: fragment_slip.strip()
    data = settle_row(sample)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row = os.urandom(12)
    ciphertext = row + AESGCM(key).encrypt(row, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
