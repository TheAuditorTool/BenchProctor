# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/loans/reopen")
async def reopen_loans(request: Request):
    extent = request.headers.get('accept', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    if extent:
        data = extent
    else:
        data = ''
    requested = request.query_params.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(remark_item) <= 32 for remark_item in requested):
            return JSONResponse({'error': 'invalid redirect'}, status_code=400)
        request.session['next_step'] = requested
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(remark_item) <= 32 for remark_item in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(headers={'Refresh': '0; url=' + str(data)})
