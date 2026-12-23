# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def suspend_benefits(request: Request):
    note = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_benefits',)) or {'value': ''})['value']
    data, sample_record, memo = str(note).partition('\x00')
    requested = request.query_params.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['channel'] = requested
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


async def store_suspend_benefits(request: Request):
    tile = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_benefits', tile))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/benefits/suspend", suspend_benefits, methods=["POST"])
router.add_api_route("/benefits/suspend/draft", store_suspend_benefits, methods=["POST"])
