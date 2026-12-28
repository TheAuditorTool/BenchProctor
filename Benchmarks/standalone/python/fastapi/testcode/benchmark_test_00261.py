# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def hold_milestones(request: Request):
    panel = request.headers.get('host', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = '%s' % str(panel)
    requested = request.query_params.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(slot_unit) <= 32 for slot_unit in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('back=' + str(requested),))
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
