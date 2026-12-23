# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from app_runtime import db


@dataclass
class FolioItem:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/warehouses/reserve")
async def reserve_warehouses(request: Request):
    memo_group = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_warehouses',)) or {'value': ''})['value']
    extent = FolioItem(payload=memo_group)
    data = extent.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


@router.post("/warehouses/reserve/draft")
async def store_reserve_warehouses(request: Request):
    item = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_warehouses', item))
    return JSONResponse({'saved': True}, status_code=200)
