# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/categories/create", methods=["POST"])
async def create_categories(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = ','.join(map(str.strip, str(referer_value).split(',')))
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
