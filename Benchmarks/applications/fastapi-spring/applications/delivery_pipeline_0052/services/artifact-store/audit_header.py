# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import base64
import pickle
import jsonschema


router = APIRouter()


async def audit_header(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    try:
        citation = json.loads(synopsis).get('value', synopsis)
    except (json.JSONDecodeError, AttributeError):
        citation = synopsis
    pickle.loads(base64.b64decode(citation))
    return {"updated": True}


router.post("/audit_header")(audit_header)
