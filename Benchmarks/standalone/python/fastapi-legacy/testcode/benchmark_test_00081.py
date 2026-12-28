# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def detail_memberships(request: Request):
    heading = request.headers.get('x-custom-header', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = [item for item in [heading, None] if item is not None][0]
    content_panel = request.session.get('owned_records') or []
    element = str(data).strip()
    if not element.isdigit() or int(element) >= len(content_panel):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(content_panel[int(element)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
