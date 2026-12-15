# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/show")
async def show_devices(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    parts = str(cookie_value).split(',')
    data = ' '.join(parts)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
