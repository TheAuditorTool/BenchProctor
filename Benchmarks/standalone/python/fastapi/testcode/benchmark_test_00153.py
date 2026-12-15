# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/venues/create", methods=["POST"])
async def create_venues(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_venues',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    exec(str(processed))
    return {"updated": True}


@router.api_route("/venues/create/draft", methods=["POST"])
async def store_create_venues(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_venues', draft))
    return JSONResponse({'saved': True}, status_code=200)
