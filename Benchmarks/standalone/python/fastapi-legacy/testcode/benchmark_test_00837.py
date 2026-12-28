# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/reserve")
async def reserve_payouts(request: Request):
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_payouts',)) or {'value': ''})['value']
    requested = request.query_params.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    return StreamingResponse(iter(['<div>' + str(cell) + '</div>']), media_type='text/html')


@router.post("/reserve/draft")
async def store_reserve_payouts(request: Request):
    passage_card = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_payouts', passage_card))
    return JSONResponse({'saved': True}, status_code=200)
