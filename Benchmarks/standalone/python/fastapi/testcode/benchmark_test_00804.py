# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


def prepare_part(column):
    def rework_slip():
        return column.strip()
    return rework_slip

router = APIRouter()


@router.post("/rosters/show")
async def show_rosters(request: Request):
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    extent_item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_rosters',)) or {'value': ''})['value']
    extent = prepare_part(extent_item)
    data = extent()
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True, "verbose": requested}


@router.post("/rosters/show/draft")
async def store_show_rosters(request: Request):
    slot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_rosters', slot))
    return JSONResponse({'saved': True}, status_code=200)
