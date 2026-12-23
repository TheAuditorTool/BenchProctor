# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/track")
async def track_venues(request: Request):
    fragment = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    data = '%s' % (fragment,)
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
