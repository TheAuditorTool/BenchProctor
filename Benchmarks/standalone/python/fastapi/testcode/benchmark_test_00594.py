# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/tally")
async def tally_vendors(request: Request):
    remark = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_vendors',)) or {'value': ''})['value']
    summary_extent = {'value': remark}
    data = summary_extent.get('value', '')
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['ratio'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


@router.post("/tally/draft")
async def store_tally_vendors(request: Request):
    sentence = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_vendors', sentence))
    return JSONResponse({'saved': True}, status_code=200)
