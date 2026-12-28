# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/periods/rank", methods=["POST"])
async def rank_periods(request: Request):
    note = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_periods',)) or {'value': ''})['value']
    data = '%s' % (note,)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


@router.api_route("/periods/rank/draft", methods=["POST"])
async def store_rank_periods(request: Request):
    snapshot_part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_periods', snapshot_part))
    return JSONResponse({'saved': True}, status_code=200)
