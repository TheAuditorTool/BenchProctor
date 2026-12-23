# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re
from app_runtime import db


def rework_unit(entry):
    def combine_row():
        return entry.strip()
    return combine_row

async def lock_benefits(request: Request):
    subject_sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_benefits',)) or {'value': ''})['value']
    passage = rework_unit(subject_sheet)
    data = passage()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


async def store_lock_benefits(request: Request):
    snapshot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_benefits', snapshot))
    return JSONResponse({'saved': True}, status_code=200)
