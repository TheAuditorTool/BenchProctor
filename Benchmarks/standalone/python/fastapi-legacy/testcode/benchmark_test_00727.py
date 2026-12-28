# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from http.cookies import Morsel
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import jsonschema


async def detail_enrollments(request: Request):
    requested = request.query_params.get('view', 'default')
    excerpt = request.cookies.get('session_token', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = unquote(excerpt)
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
