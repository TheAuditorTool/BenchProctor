# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/visits/cancel")
async def cancel_visits(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data, _sep, _rest = str(referer_value).partition('\x00')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
