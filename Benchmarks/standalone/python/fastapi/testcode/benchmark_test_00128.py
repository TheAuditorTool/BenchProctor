# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import functools
import base64
import jsonschema


async def assign_courses(request: Request):
    requested = request.query_params.get('theme', 'light')
    sentence = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    record_extent = functools.partial(''.join, [str(sentence)])
    data = record_extent()
    cookie = SimpleCookie()
    cookie['__Host-session'] = str(data)
    cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Host-session'].OutputString())
    return resp
