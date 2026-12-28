# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/enrollments/tally")
async def tally_enrollments(request: Request):
    notice = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_enrollments',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(notice).split(',')))
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


@router.post("/enrollments/tally/draft")
async def store_tally_enrollments(request: Request):
    row_block = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_enrollments', row_block))
    return JSONResponse({'saved': True}, status_code=200)
