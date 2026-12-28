# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/archive")
async def archive_programs(request: Request):
    segment = request.headers.get('accept', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = '{}'.format(segment)
    requested = request.query_params.get('tab', 'summary')
    outline_slip = Morsel()
    outline_slip.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    outline_slip['httponly'] = True
    outline_slip['samesite'] = 'Strict'
    outline_slip['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', outline_slip.OutputString())
    return resp
