# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/guests/approve", methods=["POST"])
async def approve_guests(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    kind = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
