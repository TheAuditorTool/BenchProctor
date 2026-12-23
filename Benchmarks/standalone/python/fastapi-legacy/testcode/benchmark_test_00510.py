# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/registrations/update", methods=["POST"])
async def update_registrations(request: Request):
    requested = request.query_params.get('channel', 'stable')
    paragraph = request.headers.get('origin', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = '%s' % (paragraph,)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
