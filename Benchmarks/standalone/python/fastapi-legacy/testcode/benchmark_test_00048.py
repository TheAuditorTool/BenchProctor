# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
from app_runtime import db


def gather_sheet(outline):
    def deliver_panel():
        return outline.strip()
    return deliver_panel

router = APIRouter()


@router.post("/rentals/pin")
async def pin_rentals(request: Request):
    portion_leaf = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_rentals',)) or {'value': ''})['value']
    piece = gather_sheet(portion_leaf)
    data = piece()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}


@router.post("/rentals/pin/draft")
async def store_pin_rentals(request: Request):
    remark = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_rentals', remark))
    return JSONResponse({'saved': True}, status_code=200)
