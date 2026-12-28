# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class NotebookRow(BaseModel):
    payload: str = ''

async def prioritize_agreements(request: Request, req: NotebookRow):
    cell = req.payload
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    if cell:
        data = cell
    else:
        data = ''
    requested = int(str(data))
    item_strip = requested + 1
    if not -2147483648 <= item_strip <= 2147483647:
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    chunk = item_strip
    return JSONResponse({'allocated': int(chunk)}, status_code=200)
