# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import AES
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


@router.post("/list")
async def list_lessons(request: Request):
    column = request.headers.get('referer', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    note_item = io.StringIO()
    note_item.write(str(column))
    data = note_item.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot = AES.new(key, AES.MODE_GCM)
    ciphertext, piece = snapshot.encrypt_and_digest(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
