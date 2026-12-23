# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db
import contextvars


pattern_slip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def review_wishlists(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    pattern_slip.set(user_id)
    data = pattern_slip.get()
    requested = request.query_params.get('per_page', '25')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
