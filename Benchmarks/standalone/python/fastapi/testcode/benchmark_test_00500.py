# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


@router.post("/archive")
async def archive_fulfillments(request: Request):
    element = request.headers.get('origin', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    text_line = io.StringIO()
    text_line.write(str(element))
    data = text_line.getvalue()
    requested = request.query_params.get('view', 'default')
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', cookie['__Secure-session'].OutputString())
    return resp
