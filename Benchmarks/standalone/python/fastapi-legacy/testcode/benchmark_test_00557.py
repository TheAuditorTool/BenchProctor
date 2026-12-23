# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/claims/split", methods=["POST"])
async def split_claims(request: Request):
    card = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_claims',)) or {'value': ''})['value']
    parts = str(card).split(',')
    data = ' '.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return {"updated": True}


@router.api_route("/claims/split/draft", methods=["POST"])
async def store_split_claims(request: Request):
    page_slip = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_claims', page_slip))
    return JSONResponse({'saved': True}, status_code=200)
