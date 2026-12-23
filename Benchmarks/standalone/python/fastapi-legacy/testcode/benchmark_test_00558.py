# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def review_rosters(request: Request):
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_rosters',)) or {'value': ''})['value']
    def derive_column(passage_column):
        yield passage_column
    data = next(derive_column(slot))
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


async def store_review_rosters(request: Request):
    part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_rosters', part))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/rosters/review", review_rosters, methods=["POST"])
router.add_api_route("/rosters/review/draft", store_review_rosters, methods=["POST"])
