# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import hmac
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LeafletTile(BaseModel):
    payload: str = ''

async def transfer_contacts(request: Request, req: LeafletTile):
    remark = req.payload
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    paragraph_column = str(remark).split(',')
    data = ' '.join(paragraph_column)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
