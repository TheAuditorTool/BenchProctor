# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


class LedgerPart(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/departments/cancel")
async def cancel_departments(request: Request, req: LedgerPart):
    extent = req.payload
    passage_stack = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage_stack)
    extent = passage_stack['value']
    sheet = {'value': '', 'mode': 'plain'} | {'value': extent}
    data = sheet['value']
    requested = request.query_params.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
