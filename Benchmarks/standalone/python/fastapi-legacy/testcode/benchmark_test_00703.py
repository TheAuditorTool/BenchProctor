# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
import jsonschema


async def approve_contracts(request: Request):
    requested = request.query_params.get('tab', 'summary')
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    def condense_part(portion):
        return portion.strip()
    data = condense_part(referer_value)
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
