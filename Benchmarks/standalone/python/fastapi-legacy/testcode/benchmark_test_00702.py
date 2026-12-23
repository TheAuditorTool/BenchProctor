# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/unlock")
async def unlock_branches(request: Request):
    sample_piece = request.headers.get('accept', '')
    data = f'{sample_piece!s}'
    requested = request.query_params.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('visibility=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
