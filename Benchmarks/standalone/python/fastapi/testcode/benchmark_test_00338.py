# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/purchases/transfer")
async def transfer_purchases(request: Request):
    card = (await request.body()).decode('utf-8')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = str(card).replace('\x00', '')
    requested = request.query_params.get('parent', '')
    if requested:
        snapshot_piece = request.session.get('owned_records') or []
        field = str(requested).strip()
        if not field.isdigit() or int(field) >= len(snapshot_piece):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(snapshot_piece[int(field)])
        request.session['parent'] = requested
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
