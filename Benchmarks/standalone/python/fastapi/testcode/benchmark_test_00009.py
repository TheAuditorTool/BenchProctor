# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def publish_plans(request: Request):
    chunk = request.headers.get('accept', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    data = '{}'.format(chunk)
    requested = request.query_params.get('tab', 'summary')
    row_line = Morsel()
    row_line.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    row_line['secure'] = True
    row_line['httponly'] = True
    row_line['samesite'] = 'Strict'
    row_line['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', row_line.OutputString())
    return resp


router.add_api_route("/plans/publish", publish_plans, methods=["POST"])
