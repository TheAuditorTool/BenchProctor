# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.api_route("/tickets/list", methods=["POST"])
async def list_tickets(request: Request):
    quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_tickets',)) or {'value': ''})['value']
    try:
        data = json.loads(quote).get('value', quote)
    except (json.JSONDecodeError, AttributeError):
        data = quote
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            caption_tile = np.int32(1999)
            total_cents = np.int32(quantity) * caption_tile
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


@router.api_route("/tickets/list/draft", methods=["POST"])
async def store_list_tickets(request: Request):
    cell = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_tickets', cell))
    return JSONResponse({'saved': True}, status_code=200)
