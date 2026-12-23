# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
import subprocess
from app_runtime import db


async def restore_prescriptions(request: Request):
    card = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_prescriptions',)) or {'value': ''})['value']
    data = '{}'.format(card)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}


async def store_restore_prescriptions(request: Request):
    sheet_card = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_prescriptions', sheet_card))
    return JSONResponse({'saved': True}, status_code=200)
