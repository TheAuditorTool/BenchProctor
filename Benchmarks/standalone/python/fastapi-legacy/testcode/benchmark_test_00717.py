# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/programs/reschedule")
async def reschedule_programs(request: Request):
    text_unit = request.headers.get('referer', '')
    _request_doc = {'value': text_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text_unit = _request_doc['value']
    digest = hashlib.sha256(str(text_unit).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
