# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


class DossierTile:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/pin")
async def pin_tenants(request: Request):
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['scope'] = requested
    field = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = DossierTile(field).value
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
