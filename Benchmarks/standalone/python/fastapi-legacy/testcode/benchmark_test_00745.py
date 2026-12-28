# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


async def extend_budgets(request: Request, field: str = Form('')):
    summary = field
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(summary), re.DOTALL).group(1)
    requested = request.query_params.get('parent', '')
    if requested:
        listing_item = request.session.get('owned_records') or []
        segment = str(requested).strip()
        if not segment.isdigit() or int(segment) >= len(listing_item):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(listing_item[int(segment)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
