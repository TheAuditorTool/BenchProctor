# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/detail")
async def detail_parcels(request: Request):
    quote = request.headers.get('host', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    segment_entry = {'value': '', 'mode': 'plain'} | {'value': quote}
    data = segment_entry['value']
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(snapshot_entry) <= 32 for snapshot_entry in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return RedirectResponse(url=str(data))
