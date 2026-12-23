# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def approve_estimates(request: Request, field: str = Form('')):
    excerpt = field
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    collect_group = lambda passage_page: passage_page.strip()
    data = collect_group(excerpt)
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        row = request.session.get('owned_records') or []
        panel = str(requested).strip()
        if not panel.isdigit() or int(panel) >= len(row):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(row[int(panel)])
        request.session['duplicate_of'] = requested
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
