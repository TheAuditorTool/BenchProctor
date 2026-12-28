# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LogbookBatch(BaseModel):
    payload: str = ''

async def lock_portfolios(request: Request, req: LogbookBatch):
    row = req.payload
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = '{}'.format(row)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
