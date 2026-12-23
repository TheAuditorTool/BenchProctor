# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from dataclasses import dataclass
import jsonschema


@dataclass
class DocketRecord:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/payments/lock")
async def lock_payments(request: Request):
    requested = request.query_params.get('channel', 'stable')
    listing = request.cookies.get('session_token', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    column_line = DocketRecord(payload=listing)
    data = column_line.payload
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
