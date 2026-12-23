# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


class RegisterLeaf(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/rate")
async def rate_periods(request: Request, req: RegisterLeaf):
    quote = req.payload
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    parts = []
    for token in str(quote).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
