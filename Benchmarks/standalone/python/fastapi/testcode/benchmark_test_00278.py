# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
from pydantic import Field, ValidationError, create_model
from app_runtime import db


async def rank_programs(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_programs',)) or {'value': ''})['value']
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(quote))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.app.state.active_tenant = str(quote)
    return {"updated": True, "sort": requested}


async def store_rank_programs(request: Request):
    subject_row = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_programs', subject_row))
    return JSONResponse({'saved': True}, status_code=200)
