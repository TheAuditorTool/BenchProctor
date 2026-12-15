# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/rank/{id:path}")
async def rank_refunds(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    profile = json.loads(str(data)).get('profile')
    if profile is not None:
        name = profile['display_name'].strip()
        return JSONResponse({'name': name}, status_code=200)
    else:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    return {"updated": True}
