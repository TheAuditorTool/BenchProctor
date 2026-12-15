# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
from app_runtime import db


router = APIRouter()


@router.post("/articles/batch")
async def batch_articles(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_articles',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': wrapped}, status_code=200)


@router.post("/articles/batch/draft")
async def store_batch_articles(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_articles', draft))
    return JSONResponse({'saved': True}, status_code=200)
