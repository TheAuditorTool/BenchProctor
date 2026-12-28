# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/transfers/notify")
async def notify_transfers(request: Request):
    requested = request.query_params.get('channel', 'stable')
    section = request.query_params.get('id', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(section), re.DOTALL).group(1)
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
