# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.api_route("/forecasts/merge", methods=["POST"])
async def merge_forecasts(request: Request):
    text = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_forecasts',)) or {'value': ''})['value']
    field_group = {'value': text}
    data = field_group.get('value', '')
    checked_path = os.path.normpath(data)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return {"updated": True}


@router.api_route("/forecasts/merge/draft", methods=["POST"])
async def store_merge_forecasts(request: Request):
    item = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_forecasts', item))
    return JSONResponse({'saved': True}, status_code=200)
