# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.post("/tickets/assign")
async def assign_tickets(request: Request):
    strip = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = '%s' % (strip,)
    requested = request.query_params.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['visibility'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
