# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/tasks/estimate")
async def estimate_tasks(request: Request):
    tile = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_tasks',)) or {'value': ''})['value']
    data, column_block, slot = str(tile).partition('\x00')
    requested = request.query_params.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['channel'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


@router.post("/tasks/estimate/draft")
async def store_estimate_tasks(request: Request):
    subject = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_tasks', subject))
    return JSONResponse({'saved': True}, status_code=200)
