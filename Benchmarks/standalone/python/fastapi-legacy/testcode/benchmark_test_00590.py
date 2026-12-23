# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/reconcile")
async def reconcile_returns(request: Request):
    row = request.headers.get('referer', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    if row:
        data = row
    else:
        data = ''
    requested = request.query_params.get('parent', '')
    if requested:
        sheet_strip = request.session.get('owned_records') or []
        caption = str(requested).strip()
        if not caption.isdigit() or int(caption) >= len(sheet_strip):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(sheet_strip[int(caption)])
        request.session['parent'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
