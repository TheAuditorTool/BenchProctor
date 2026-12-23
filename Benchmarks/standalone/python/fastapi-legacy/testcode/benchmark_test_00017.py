# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/submit/{id:path}")
async def submit_lessons(request: Request, id: str):
    row = id
    topic_row = str(row).split(',')
    data = ' '.join(topic_row)
    requested = request.query_params.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('visibility=' + str(requested),))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
