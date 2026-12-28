# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema
from fastapi.responses import JSONResponse


async def list_allocations(request: Request):
    quote = request.cookies.get('session_token', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = [item for item in [quote, None] if item is not None][0]
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}
