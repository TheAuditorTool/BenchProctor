# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/update")
async def update_visits(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = '%s' % str(note)
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['scope'] = requested
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
