# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


@router.post("/resume")
async def resume_venues(request: Request):
    portion = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = str(portion).replace('\x00', '')
    requested = request.query_params.get('tab', 'summary')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
