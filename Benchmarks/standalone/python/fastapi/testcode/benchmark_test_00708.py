# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class BookletStrip(BaseModel):
    payload: str = ''
logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def assign_segments(request: Request, req: BookletStrip):
    column = req.payload
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(column)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/segments/assign", assign_segments, methods=["POST"])
