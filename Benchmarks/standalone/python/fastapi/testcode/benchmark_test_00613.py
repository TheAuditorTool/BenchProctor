# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
from app_runtime import db


router = APIRouter()


async def schedule_ratings(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_ratings',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': wrapped}, status_code=200)


async def store_schedule_ratings(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_ratings', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/ratings/schedule", schedule_ratings, methods=["POST"])
router.add_api_route("/ratings/schedule/draft", store_schedule_ratings, methods=["POST"])
