# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/addresses/price")
async def price_addresses(request: Request):
    requested = request.query_params.get('next_step', '/orders')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(notice) <= 32 for notice in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('next_step=' + str(requested),))
    sheet_card = request.cookies.get('session_token', '')
    _request_doc = {'value': sheet_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet_card = _request_doc['value']
    def reshape_entry(chunk):
        return chunk.strip()
    data = reshape_entry(sheet_card)
    return Response(status_code=302, headers={'Location': str(data)})
