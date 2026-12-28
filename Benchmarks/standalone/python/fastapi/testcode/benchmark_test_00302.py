# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA3_256
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def plan_periods(request: Request):
    note = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_periods',)) or {'value': ''})['value']
    subject_card = 'json' if str(note).lstrip().startswith('{') else 'text'
    match subject_card:
        case 'json':
            data = str(note).strip()
        case _:
            data = str(note)
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


async def store_plan_periods(request: Request):
    row = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_periods', row))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/periods/plan", plan_periods, methods=["POST"])
router.add_api_route("/periods/plan/draft", store_plan_periods, methods=["POST"])
