# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/pickups/archive", methods=["POST"])
async def archive_pickups(request: Request):
    requested = request.query_params.get('tab', 'summary')
    extent = request.query_params.get('id', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    pending = list(str(extent).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
