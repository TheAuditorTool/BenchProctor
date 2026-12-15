# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def confirm_warehouses(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    _request_value.set(field_value)
    data = _request_value.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(processed))
    return {"updated": True}
