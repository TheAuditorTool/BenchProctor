# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class FolioRow(BaseModel):
    payload: str = ''
logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/detail")
async def detail_units(request: Request, req: FolioRow):
    panel = req.payload
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(panel)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
