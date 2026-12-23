# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import base64
import jsonschema


@dataclass
class LogbookLine:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/lots/list", methods=["POST"])
async def list_lots(request: Request):
    item = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    extent_entry = LogbookLine(payload=item)
    data = extent_entry.payload
    requested = request.query_params.get('channel', 'stable')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
