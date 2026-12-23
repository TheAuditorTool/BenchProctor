# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/events/confirm", methods=["POST"])
async def confirm_events(request: Request, field: str = Form('')):
    column = field
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = str(column).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
