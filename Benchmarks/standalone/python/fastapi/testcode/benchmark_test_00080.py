# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/rosters/transfer")
async def transfer_rosters(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        fragment = request.session.get('owned_records') or []
        element_block = str(requested).strip()
        if not element_block.isdigit() or int(element_block) >= len(fragment):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(fragment[int(element_block)])
        request.session['parent'] = requested
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_rosters',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


@router.post("/rosters/transfer/draft")
async def store_transfer_rosters(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_rosters', draft))
    return JSONResponse({'saved': True}, status_code=200)
