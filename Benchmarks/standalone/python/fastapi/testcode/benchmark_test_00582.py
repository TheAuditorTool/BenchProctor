# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
import jsonschema


router = APIRouter()


async def cancel_wishlists(request: Request):
    heading = request.cookies.get('session_token', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = str(heading).replace('\x00', '')
    requested = request.query_params.get('locale', 'en_US')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    return resp


router.add_api_route("/wishlists/cancel", cancel_wishlists, methods=["POST"])
