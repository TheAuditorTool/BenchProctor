# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
import jsonschema


router = APIRouter()


@router.post("/estimate")
async def estimate_clinics(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    element = 'json' if str(cookie_value).lstrip().startswith('{') else 'text'
    match element:
        case 'json':
            data = str(cookie_value).strip()
        case _:
            data = str(cookie_value)
    return Response(status_code=302, headers={'Location': str(data)})
