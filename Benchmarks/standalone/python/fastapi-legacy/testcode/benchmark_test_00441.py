# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


router = APIRouter()


async def split_units(request: Request):
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_units',)) or {'value': ''})['value']
    data, _sep, _rest = str(panel).partition('\x00')
    db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return {"updated": True}


async def store_split_units(request: Request):
    content_column = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_units', content_column))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/units/split", split_units, methods=["POST"])
router.add_api_route("/units/split/draft", store_split_units, methods=["POST"])
