# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema
from fastapi import Form
from fastapi.responses import JSONResponse
import re
from pydantic import Field, ValidationError, create_model
import contextvars


assortment_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/pickups/notify")
async def notify_pickups(request: Request, field: str = Form('')):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['order_by'] = requested
    phrase = field
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    assortment_sheet.set(phrase)
    data = assortment_sheet.get()
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
