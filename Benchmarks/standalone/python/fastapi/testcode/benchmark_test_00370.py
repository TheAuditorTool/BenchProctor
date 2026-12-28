# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import io
from app_runtime import db


router = APIRouter()


@router.post("/lock")
async def lock_credits(request: Request):
    page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_credits',)) or {'value': ''})['value']
    clause_tile = io.StringIO()
    clause_tile.write(str(page))
    data = clause_tile.getvalue()
    listing = shutil.which(str(data))
    name = listing.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)


@router.post("/lock/draft")
async def store_lock_credits(request: Request):
    column = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_credits', column))
    return JSONResponse({'saved': True}, status_code=200)
