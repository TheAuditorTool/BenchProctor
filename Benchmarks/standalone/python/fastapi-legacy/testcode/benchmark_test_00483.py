# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import jsonschema


router = APIRouter()


@router.post("/positions/reopen")
async def reopen_positions(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    if nested_value:
        data = nested_value
    else:
        data = ''
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
