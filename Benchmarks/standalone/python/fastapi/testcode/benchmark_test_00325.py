# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import jsonschema
import contextvars


variant_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/prices/approve", methods=["POST"])
async def approve_prices(request: Request, field: str = Form('')):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['order_by'] = requested
    text = field
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    variant_panel.set(text)
    data = variant_panel.get()
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
