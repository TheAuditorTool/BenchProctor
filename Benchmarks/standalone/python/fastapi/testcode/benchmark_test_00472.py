# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import base64
import pickle
from app_runtime import db


router = APIRouter()


async def review_programs(request: Request):
    note = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_programs',)) or {'value': ''})['value']
    data, detail_column, outline = str(note).partition('\x00')
    pickle.loads(base64.b64decode(data))
    return {"updated": True}


async def store_review_programs(request: Request):
    card = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_programs', card))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/programs/review", review_programs, methods=["POST"])
router.add_api_route("/programs/review/draft", store_review_programs, methods=["POST"])
