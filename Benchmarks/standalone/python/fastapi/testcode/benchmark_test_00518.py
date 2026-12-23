# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import functools
import base64
import jsonschema


router = APIRouter()


@router.api_route("/trips/split", methods=["POST"])
async def split_trips(request: Request):
    requested = request.query_params.get('theme', 'light')
    item = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    segment_unit = functools.partial(''.join, [str(item)])
    data = segment_unit()
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
