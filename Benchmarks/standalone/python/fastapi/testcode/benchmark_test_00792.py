# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


class TabletGroup(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/detail")
async def detail_dispatches(request: Request, req: TabletGroup):
    phrase = req.payload
    content_stack = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_stack)
    phrase = content_stack['value']
    sheet = {'value': '', 'mode': 'plain'} | {'value': phrase}
    data = sheet['value']
    requested = request.query_params.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
