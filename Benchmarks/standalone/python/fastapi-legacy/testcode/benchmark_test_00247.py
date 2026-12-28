# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/projects/batch")
async def batch_projects(request: Request):
    portion_leaf = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': portion_leaf}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion_leaf = _request_doc['value']
    memo_field = {'value': '', 'mode': 'plain'} | {'value': portion_leaf}
    data = memo_field['value']
    passage_strip = json.loads(data)
    return JSONResponse({'parsed': str(passage_strip)}, status_code=200)
