# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/leases/pause")
async def pause_leases(request: Request):
    column = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = ','.join(map(str.strip, str(column).split(',')))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ChaCha20Poly1305(key).decrypt(blob[:12], blob[12:], None)
    return JSONResponse({'length': len(plaintext)}, status_code=200)
