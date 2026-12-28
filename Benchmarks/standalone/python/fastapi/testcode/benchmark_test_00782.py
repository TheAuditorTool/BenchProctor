# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


@router.post("/benefits/merge")
async def merge_benefits(request: Request):
    detail = request.headers.get('accept', '')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    if detail:
        data = detail
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
