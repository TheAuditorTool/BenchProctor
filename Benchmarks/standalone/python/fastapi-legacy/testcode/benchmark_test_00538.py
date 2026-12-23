# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from dataclasses import dataclass
import jsonschema


@dataclass
class LogbookField:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/quotes/hold", methods=["POST"])
async def hold_quotes(request: Request):
    requested = request.query_params.get('channel', 'stable')
    column = request.cookies.get('session_token', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    listing_piece = LogbookField(payload=column)
    data = listing_piece.payload
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
