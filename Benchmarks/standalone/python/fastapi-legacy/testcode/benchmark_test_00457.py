# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


async def approve_reservations(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    kind = 'json' if str(upload_name).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(upload_name).strip()
        case _:
            data = str(upload_name)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(size, dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
