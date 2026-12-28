# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import jsonschema
import contextvars


scheme_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def confirm_assets(request: Request):
    card = request.query_params.get('id', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    scheme_batch.set(card)
    data = scheme_batch.get()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
