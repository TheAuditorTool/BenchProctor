# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ctypes
from fastapi.responses import JSONResponse
import jsonschema


async def track_trips(request: Request, id: str):
    subject = id
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    data = '%s' % (subject,)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(data)
    fragment_panel = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JSONResponse({'allocated': len(fragment_panel)}, status_code=200)
