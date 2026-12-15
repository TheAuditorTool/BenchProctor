# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from fastapi.responses import JSONResponse
import jsonschema


async def suspend_reviews(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = user_id if user_id else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
