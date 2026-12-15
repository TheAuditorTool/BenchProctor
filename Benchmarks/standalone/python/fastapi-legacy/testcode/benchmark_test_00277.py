# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

async def settle_categories(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True}
