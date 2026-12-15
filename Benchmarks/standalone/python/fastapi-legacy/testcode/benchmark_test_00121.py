# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/lessons/duplicate")
async def duplicate_lessons(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = ' '.join(str(cookie_value).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    request.session.update({'data': str(processed)})
    return {"updated": True}
