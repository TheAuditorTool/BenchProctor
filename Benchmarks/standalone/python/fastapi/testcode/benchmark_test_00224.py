# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import io
from app_runtime import db


router = APIRouter()


@router.post("/loans/reschedule")
async def reschedule_loans(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_loans',)) or {'value': ''})['value']
    buffer = io.StringIO()
    buffer.write(str(stored_value))
    data = buffer.getvalue()
    return Response(status_code=302, headers={'Location': str(data)})


@router.post("/loans/reschedule/draft")
async def store_reschedule_loans(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_loans', draft))
    return JSONResponse({'saved': True}, status_code=200)
