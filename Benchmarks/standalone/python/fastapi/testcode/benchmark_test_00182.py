# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/rosters/reschedule")
async def reschedule_rosters(request: Request):
    entry = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_rosters',)) or {'value': ''})['value']
    excerpt_entry = {'value': entry}
    data = excerpt_entry.get('value', '')
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['ratio'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


@router.post("/rosters/reschedule/draft")
async def store_reschedule_rosters(request: Request):
    panel = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_rosters', panel))
    return JSONResponse({'saved': True}, status_code=200)
