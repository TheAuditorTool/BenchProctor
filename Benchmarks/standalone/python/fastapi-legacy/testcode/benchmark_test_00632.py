# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/restore")
async def restore_menus(request: Request):
    requested = request.query_params.get('duplicate_of', '')
    if requested:
        piece_field = request.session.get('owned_records') or []
        caption = str(requested).strip()
        if not caption.isdigit() or int(caption) >= len(piece_field):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(piece_field[int(caption)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    excerpt = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = '{}'.format(excerpt)
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
