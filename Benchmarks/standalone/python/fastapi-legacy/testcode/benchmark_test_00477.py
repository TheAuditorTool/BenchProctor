# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/unlock")
async def unlock_customers(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = str(note).replace('\x00', '')
    requested = request.query_params.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    request.app.state.active_tenant = str(data)
    return {"updated": True}
