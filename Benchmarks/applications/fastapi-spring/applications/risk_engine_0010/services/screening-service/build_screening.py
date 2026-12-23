# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/build_screening")
async def build_screening(request: Request):
    passage = request.headers.get('referer', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", verdict):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(verdict))
    return {"updated": True}
