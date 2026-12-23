# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from app_runtime import db


def derive_stack(card):
    def arrange_leaf():
        return card.strip()
    return arrange_leaf

router = APIRouter()


@router.post("/estimate")
async def estimate_portfolios(request: Request):
    element_lot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_portfolios',)) or {'value': ''})['value']
    fragment = derive_stack(element_lot)
    data = fragment()
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}


@router.post("/estimate/draft")
async def store_estimate_portfolios(request: Request):
    field = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_portfolios', field))
    return JSONResponse({'saved': True}, status_code=200)
