# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/rotate_digest/{id:path}")
async def rotate_digest(request: Request, id: str):
    memo = request.path_params.get('id', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    verdict = unquote(memo)
    parsed = json.JSONDecoder().decode(str(verdict))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
