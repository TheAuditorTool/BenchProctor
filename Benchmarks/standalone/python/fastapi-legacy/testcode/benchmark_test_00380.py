# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/claims/price")
async def price_claims(request: Request):
    caption = request.headers.get('referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    if caption:
        data = caption
    else:
        data = ''
    requested = request.query_params.get('parent', '')
    if requested:
        text_item = request.session.get('owned_records') or []
        row = str(requested).strip()
        if not row.isdigit() or int(row) >= len(text_item):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(text_item[int(row)])
        request.session['parent'] = requested
    text_item = request.session.get('owned_records') or []
    row = str(data).strip()
    if not row.isdigit() or int(row) >= len(text_item):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(text_item[int(row)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
