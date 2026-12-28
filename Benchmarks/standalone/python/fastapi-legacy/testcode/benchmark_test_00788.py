# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/carriers/suspend")
async def suspend_carriers(request: Request):
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_carriers',)) or {'value': ''})['value']
    if cell:
        data = cell
    else:
        data = ''
    requested = request.query_params.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
        except jsonschema.ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}


@router.post("/carriers/suspend/draft")
async def store_suspend_carriers(request: Request):
    fragment_extent = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_carriers', fragment_extent))
    return JSONResponse({'saved': True}, status_code=200)
