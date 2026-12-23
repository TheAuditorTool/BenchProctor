# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/devices/pin")
async def pin_devices(request: Request):
    snapshot = (await request.body()).decode('utf-8')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': snapshot}
    data = options['value']
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(remark_lot) <= 32 for remark_lot in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
