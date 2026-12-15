# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import base64
import pickle
import jsonschema


router = APIRouter()


@router.post("/tours/hold/{id:path}")
async def hold_tours(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    try:
        data = json.loads(path_value).get('value', path_value)
    except (json.JSONDecodeError, AttributeError):
        data = path_value
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
