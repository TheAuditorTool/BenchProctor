# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


router = APIRouter()


@router.api_route("/allocations/reopen", methods=["POST"])
async def reopen_allocations(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_allocations',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    db_conn.executemany("UPDATE users SET bio = '" + str(processed) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


@router.api_route("/allocations/reopen/draft", methods=["POST"])
async def store_reopen_allocations(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_allocations', draft))
    return JSONResponse({'saved': True}, status_code=200)
