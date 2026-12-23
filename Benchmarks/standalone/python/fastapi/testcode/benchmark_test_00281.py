# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/restore/{id:path}")
async def restore_budgets(request: Request, id: str):
    card = id
    data = '{}'.format(card)
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['scope'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
