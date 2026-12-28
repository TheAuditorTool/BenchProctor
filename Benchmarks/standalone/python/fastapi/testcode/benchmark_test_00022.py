# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class DocketExtent:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/packages/reconcile")
async def reconcile_packages(request: Request):
    requested = request.query_params.get('tab', 'summary')
    draft = request.headers.get('origin', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    fragment_column = DocketExtent(payload=draft)
    data = fragment_column.payload
    element = Morsel()
    element.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    element['secure'] = True
    element['httponly'] = True
    element['samesite'] = 'Strict'
    element['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', element.OutputString())
    return resp
