# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt
from app_runtime import db


router = APIRouter()


@router.api_route("/customers/reschedule", methods=["POST"])
async def reschedule_customers(request: Request):
    text = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_customers',)) or {'value': ''})['value']
    data = text if text else 'default'
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


@router.api_route("/customers/reschedule/draft", methods=["POST"])
async def store_reschedule_customers(request: Request):
    panel_slip = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_customers', panel_slip))
    return JSONResponse({'saved': True}, status_code=200)
