# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
import contextvars


class UserInput(BaseModel):
    payload: str = ''
_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def publish_tenants(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    _request_value.set(json_value)
    data = _request_value.get()
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return {"updated": True, "page": page}
