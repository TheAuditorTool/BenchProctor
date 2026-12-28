# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/estimate")
async def estimate_enrollments(request: Request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_enrollments',)) or {'value': ''})['value']
    phrase_part = {'value': excerpt}
    data = phrase_part.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


@router.post("/estimate/draft")
async def store_estimate_enrollments(request: Request):
    outline = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_enrollments', outline))
    return JSONResponse({'saved': True}, status_code=200)
