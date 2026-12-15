# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/terms/close", methods=["POST"])
async def close_terms(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_terms',)) or {'value': ''})['value']
    data = re.fullmatch(r'(.*)', str(stored_value), re.DOTALL).group(1)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


@router.api_route("/terms/close/draft", methods=["POST"])
async def store_close_terms(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_terms', draft))
    return JSONResponse({'saved': True}, status_code=200)
