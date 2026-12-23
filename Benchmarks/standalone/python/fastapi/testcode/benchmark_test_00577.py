# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_packages(request: Request):
    clause = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_packages',)) or {'value': ''})['value']
    try:
        data = json.loads(clause).get('value', clause)
    except (json.JSONDecodeError, AttributeError):
        data = clause
    card_lot = Path('/var/app/data').resolve()
    checked_path = (card_lot / data).resolve()
    if card_lot not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(checked_path)


@router.post("/list/draft")
async def store_list_packages(request: Request):
    posting = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_packages', posting))
    return JSONResponse({'saved': True}, status_code=200)
