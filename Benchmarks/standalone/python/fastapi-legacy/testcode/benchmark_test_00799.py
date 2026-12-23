# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
import jsonschema


router = APIRouter()


@router.api_route("/carriers/create", methods=["POST"])
async def create_carriers(request: Request):
    requested = request.query_params.get('theme', 'light')
    posting = request.cookies.get('session_token', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = ' '.join(str(posting).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp
