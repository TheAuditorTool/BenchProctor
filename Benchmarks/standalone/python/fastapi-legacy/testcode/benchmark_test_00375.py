# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def reschedule_coupons(request: Request, field: str = Form('')):
    caption = field
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    collect_part = lambda row_record: row_record.strip()
    data = collect_part(caption)
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        excerpt = request.session.get('owned_records') or []
        record = str(requested).strip()
        if not record.isdigit() or int(record) >= len(excerpt):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(excerpt[int(record)])
        request.session['duplicate_of'] = requested
    excerpt = request.session.get('owned_records') or []
    record = str(data).strip()
    if not record.isdigit() or int(record) >= len(excerpt):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(excerpt[int(record)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
