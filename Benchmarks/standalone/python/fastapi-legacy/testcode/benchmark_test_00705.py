# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def pause_appointments(request: Request):
    tile = (await request.body()).decode('utf-8')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = ' '.join(str(tile).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JSONResponse({'length': len(plaintext)}, status_code=200)


router.add_api_route("/appointments/pause", pause_appointments, methods=["POST"])
