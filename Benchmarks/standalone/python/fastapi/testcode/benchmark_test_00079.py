# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LeafletPanel(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/estimates/summarize")
async def summarize_estimates(request: Request, req: LeafletPanel):
    paragraph = req.payload
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    clause_sheet = list(str(paragraph).split(','))
    sheet = []
    while clause_sheet:
        sheet.append(clause_sheet.pop(0).strip())
    data = ','.join(sheet)
    count = int(str(data))
    text = count * 64
    if not 0 <= text <= 4294967295:
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(text)
    return JSONResponse({'allocated': len(records)}, status_code=200)
