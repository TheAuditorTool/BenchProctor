# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import io
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/payouts/split")
async def split_payouts(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        posting = request.session.get('owned_records') or []
        fragment_extent = str(requested).strip()
        if not fragment_extent.isdigit() or int(fragment_extent) >= len(posting):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(posting[int(fragment_extent)])
        request.session['parent'] = requested
    segment = (request.headers.getlist('x-tag') or [''])[0]
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    element = io.StringIO()
    element.write(str(segment))
    data = element.getvalue()
    posting = request.session.get('owned_records') or []
    fragment_extent = str(data).strip()
    if not fragment_extent.isdigit() or int(fragment_extent) >= len(posting):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(posting[int(fragment_extent)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
