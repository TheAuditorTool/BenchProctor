# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
import functools
from app_runtime import db


router = APIRouter()


@router.post("/dispatches/update")
async def update_dispatches(request: Request):
    card = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_dispatches',)) or {'value': ''})['value']
    item_panel = functools.partial(''.join, [str(card)])
    data = item_panel()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


@router.post("/dispatches/update/draft")
async def store_update_dispatches(request: Request):
    topic = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_dispatches', topic))
    return JSONResponse({'saved': True}, status_code=200)
