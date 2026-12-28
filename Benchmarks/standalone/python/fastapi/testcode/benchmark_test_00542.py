# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/publish/{id:path}")
async def publish_batches(request: Request, id: str):
    panel = id
    if panel:
        data = panel
    else:
        data = ''
    requested = request.query_params.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        request.session['parent'] = requested
    posting_entry = request.session.get('owned_records') or []
    record_slip = str(data).strip()
    if not record_slip.isdigit() or int(record_slip) >= len(posting_entry):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(posting_entry[int(record_slip)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
