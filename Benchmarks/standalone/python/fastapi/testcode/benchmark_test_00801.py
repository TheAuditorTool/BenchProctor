# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/detail")
async def detail_rewards(request: Request):
    card = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_rewards',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(card)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


@router.post("/detail/draft")
async def store_detail_rewards(request: Request):
    text_line = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_rewards', text_line))
    return JSONResponse({'saved': True}, status_code=200)
