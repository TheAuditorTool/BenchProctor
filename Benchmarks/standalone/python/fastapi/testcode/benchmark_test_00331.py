# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def summarize_teams(request: Request):
    requested = request.query_params.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('visibility=' + str(requested),))
    fragment = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    data = fragment if fragment else 'default'
    phrase_lot = request.session.get('owned_records') or []
    detail = str(data).strip()
    if not detail.isdigit() or int(detail) >= len(phrase_lot):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(phrase_lot[int(detail)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
