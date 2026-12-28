# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/rank")
async def rank_donations(request: Request):
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
    card = request.headers.get('authorization', '')
    data = card if card else 'default'
    topic_column = request.session.get('owned_records') or []
    block_group = str(data).strip()
    if not block_group.isdigit() or int(block_group) >= len(topic_column):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(topic_column[int(block_group)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
