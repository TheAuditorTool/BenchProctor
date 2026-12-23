# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/close")
async def close_lessons(request: Request):
    panel = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = ','.join(map(str.strip, str(panel).split(',')))
    clause_page = int(str(data))
    try:
        with np.errstate(over='raise'):
            sheet = np.int32(1999)
            paragraph = np.int32(clause_page) * sheet
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    return JSONResponse({'total_cents': int(paragraph)}, status_code=200)
