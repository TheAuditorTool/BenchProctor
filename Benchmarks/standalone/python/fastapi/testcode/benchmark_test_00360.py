# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import ctypes
import jsonschema


class AlbumPart(BaseModel):
    payload: str = ''

async def summarize_fleets(request: Request, req: AlbumPart):
    notice = req.payload
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    if notice:
        data = notice
    else:
        data = ''
    requested = int(str(data))
    remark_item = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': remark_item}, status_code=200)
