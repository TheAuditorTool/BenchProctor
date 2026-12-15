# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema


async def archive_timesheets(request: Request):
    host_value = request.headers.get('host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': host_value}
    data = options['value']
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
