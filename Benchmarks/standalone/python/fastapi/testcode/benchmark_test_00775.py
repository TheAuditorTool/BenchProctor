# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/pledges/track")
async def track_pledges(request: Request):
    requested = request.query_params.get('theme', 'light')
    element = request.headers.get('referer', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(element), httponly=True, samesite='Strict')
    return resp
