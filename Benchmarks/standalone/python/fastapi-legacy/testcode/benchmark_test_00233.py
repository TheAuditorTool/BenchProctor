# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db


class CasebookGroup(BaseModel):
    payload: str = ''
logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/fleets/notify", methods=["POST"])
async def notify_fleets(request: Request, req: CasebookGroup):
    item = req.payload
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    if item:
        data = item
    else:
        data = ''
    requested = request.query_params.get('limit', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(requested))
        except ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
