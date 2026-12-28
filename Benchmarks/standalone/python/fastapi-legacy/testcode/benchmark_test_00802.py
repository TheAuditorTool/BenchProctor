# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/create")
async def create_periods(request: Request):
    subject = request.headers.get('referer', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    def deliver_part(heading_leaf):
        yield heading_leaf
    data = next(deliver_part(subject))
    requested = request.query_params.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp
