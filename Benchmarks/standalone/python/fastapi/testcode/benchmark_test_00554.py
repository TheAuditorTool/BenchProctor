# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import jsonschema


@dataclass
class RegisterUnit:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def track_categories(request: Request):
    requested = request.query_params.get('tab', 'summary')
    chunk = request.headers.get('origin', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    sheet_stack = RegisterUnit(payload=chunk)
    data = sheet_stack.payload
    tile = Morsel()
    tile.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    tile['httponly'] = True
    tile['samesite'] = 'Strict'
    tile['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', tile.OutputString())
    return resp


router.add_api_route("/categories/track", track_categories, methods=["POST"])
