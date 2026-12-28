# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/reopen")
async def reopen_teams(request: Request):
    listing = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_teams',)) or {'value': ''})['value']
    text_part = {'value': listing}
    data = text_part.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


@router.post("/reopen/draft")
async def store_reopen_teams(request: Request):
    paragraph = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_teams', paragraph))
    return JSONResponse({'saved': True}, status_code=200)
