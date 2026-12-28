# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
import jsonschema


router = APIRouter()


@router.post("/audit_batch")
async def audit_batch(request: Request):
    remark = (await request.body()).decode('utf-8')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    parts = str(remark).split(',')
    dunning = ' '.join(parts)
    pickle.loads(base64.b64decode(dunning))
    return {"updated": True}
