# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/confirm")
async def confirm_fleets(request: Request):
    text = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_fleets',)) or {'value': ''})['value']
    if text:
        data = text
    else:
        data = ''
    requested = request.query_params.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}


@router.post("/confirm/draft")
async def store_confirm_fleets(request: Request):
    note_part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_fleets', note_part))
    return JSONResponse({'saved': True}, status_code=200)
