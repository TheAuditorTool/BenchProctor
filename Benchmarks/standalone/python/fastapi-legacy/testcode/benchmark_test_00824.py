# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from http.cookies import SimpleCookie
from starlette.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/reserve")
async def reserve_addresses(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    parts = str(referer_value).split(',')
    data = ' '.join(parts)
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', cookie['session'].OutputString())
    return resp
