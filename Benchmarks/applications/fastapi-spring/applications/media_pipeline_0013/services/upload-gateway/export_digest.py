# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/export_digest")
async def export_digest(request: Request):
    synopsis = request.query_params.get('id', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    parts = str(synopsis).split(',')
    montage = ' '.join(parts)
    parsed = json.loads(montage)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
