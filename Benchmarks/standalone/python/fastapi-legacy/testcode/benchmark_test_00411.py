# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db


class PamphletPage(BaseModel):
    payload: str = ''
logging.basicConfig(level=logging.INFO)

async def hold_projects(request: Request, req: PamphletPage):
    record = req.payload
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    if record:
        data = record
    else:
        data = ''
    requested = request.query_params.get('limit', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(requested))
        except ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    logging.info('User action: ' + str(data))
    return {"updated": True}
