# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.api_route("/departments/reschedule", methods=["POST"])
async def reschedule_departments(request: Request):
    paragraph = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_departments',)) or {'value': ''})['value']
    try:
        data = json.loads(paragraph).get('value', paragraph)
    except (json.JSONDecodeError, AttributeError):
        data = paragraph
    return FileResponse('/var/app/data/' + str(data))


@router.api_route("/departments/reschedule/draft", methods=["POST"])
async def store_reschedule_departments(request: Request):
    tile_piece = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_departments', tile_piece))
    return JSONResponse({'saved': True}, status_code=200)
