# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/format_ledger")
async def format_ledger(request: Request):
    passage = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    parsed = json.JSONDecoder().decode(str(passage))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
