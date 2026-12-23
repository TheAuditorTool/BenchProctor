# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def estimate_coupons(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        detail = request.session.get('owned_records') or []
        posting_item = str(requested).strip()
        if not posting_item.isdigit() or int(posting_item) >= len(detail):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(detail[int(posting_item)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    heading = request.query_params.get('id', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    field = []
    for note in str(heading).split(','):
        field.append(note.strip())
    data = ','.join(field)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
