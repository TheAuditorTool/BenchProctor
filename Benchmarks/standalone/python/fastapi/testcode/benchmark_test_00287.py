# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
import functools
from app_runtime import db


router = APIRouter()


@router.post("/prices/create")
async def create_prices(request: Request):
    sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_prices',)) or {'value': ''})['value']
    segment_piece = functools.partial(''.join, [str(sentence)])
    data = segment_piece()
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


@router.post("/prices/create/draft")
async def store_create_prices(request: Request):
    entry = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_prices', entry))
    return JSONResponse({'saved': True}, status_code=200)
