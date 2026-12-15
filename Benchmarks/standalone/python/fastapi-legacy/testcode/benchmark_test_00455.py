# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import jsonschema


async def assign_prices(request: Request):
    accept_value = request.headers.get('accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", accept_value):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = accept_value
    request.app.state.active_tenant = str(processed)
    return {"updated": True}
