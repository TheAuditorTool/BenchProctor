# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import ctypes
import jsonschema


async def close_timesheets(request: Request):
    caption_card = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': caption_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption_card = _request_doc['value']
    sheet = 'json' if str(caption_card).lstrip().startswith('{') else 'text'
    match sheet:
        case 'json':
            data = str(caption_card).strip()
        case _:
            data = str(caption_card)
    requested = int(str(data))
    paragraph = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': paragraph}, status_code=200)
