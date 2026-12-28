# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/plan/{id:path}")
async def plan_leads(request: Request, id: str):
    subject = id
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", subject):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(subject)})
    return {"updated": True}
