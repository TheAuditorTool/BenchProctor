# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/detail")
async def detail_inspections(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    def convert_panel(card):
        return card.strip()
    data = convert_panel(raw_body)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item_card = os.urandom(12)
    ciphertext = item_card + ChaCha20Poly1305(key).encrypt(item_card, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
