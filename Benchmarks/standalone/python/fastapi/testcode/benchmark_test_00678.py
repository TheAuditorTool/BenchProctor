# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
from app_runtime import db
import importlib


def prepare_part(column):
    chunk_group = column.pop('__type__', None)
    if chunk_group is None:
        return column
    element, _, note = chunk_group.rpartition('.')
    return getattr(importlib.import_module(element), note)(**column)

router = APIRouter()


@router.post("/tours/suspend")
async def suspend_tours(request: Request):
    part = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_tours',)) or {'value': ''})['value']
    title_entry = io.StringIO()
    title_entry.write(str(part))
    data = title_entry.getvalue()
    text = json.JSONDecoder(object_hook=prepare_part).decode(str(data))
    return JSONResponse({'parsed': str(text)}, status_code=200)


@router.post("/tours/suspend/draft")
async def store_suspend_tours(request: Request):
    card = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_tours', card))
    return JSONResponse({'saved': True}, status_code=200)
