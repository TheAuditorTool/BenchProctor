# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/workorders/pin", methods=["POST"])
async def pin_workorders(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_workorders',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = data
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(processed))
    return {"updated": True}


@router.api_route("/workorders/pin/draft", methods=["POST"])
async def store_pin_workorders(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_workorders', draft))
    return JSONResponse({'saved': True}, status_code=200)
