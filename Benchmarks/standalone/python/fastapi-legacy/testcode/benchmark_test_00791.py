# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import re
import jsonschema


router = APIRouter()


@router.post("/channels/show")
async def show_channels(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    exec(str(data))
    return {"updated": True}
