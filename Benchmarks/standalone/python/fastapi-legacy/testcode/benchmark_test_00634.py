# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import ctypes
from fastapi.responses import JSONResponse
import jsonschema


async def restore_trainings(request: Request):
    outline = request.headers.get('referer', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    match {'value': outline}:
        case {'value': data}:
            pass
    count = int(str(data))
    quote_lot = count * 64
    if not 0 <= quote_lot <= 4294967295:
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(quote_lot)
    return JSONResponse({'allocated': len(records)}, status_code=200)
