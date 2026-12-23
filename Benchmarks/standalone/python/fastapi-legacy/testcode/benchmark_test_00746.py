# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/invoices/reschedule", methods=["POST"])
async def reschedule_invoices(request: Request):
    posting = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_invoices',)) or {'value': ''})['value']
    def resolve_card(portion_column):
        yield portion_column
    data = next(resolve_card(posting))
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


@router.api_route("/invoices/reschedule/draft", methods=["POST"])
async def store_reschedule_invoices(request: Request):
    slot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_invoices', slot))
    return JSONResponse({'saved': True}, status_code=200)
