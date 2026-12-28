# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


async def duplicate_leases(request: Request):
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_leases',)) or {'value': ''})['value']
    try:
        data = json.loads(cell).get('value', cell)
    except (json.JSONDecodeError, AttributeError):
        data = cell
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


async def store_duplicate_leases(request: Request):
    slot_record = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_leases', slot_record))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/leases/duplicate", duplicate_leases, methods=["POST"])
router.add_api_route("/leases/duplicate/draft", store_duplicate_leases, methods=["POST"])
