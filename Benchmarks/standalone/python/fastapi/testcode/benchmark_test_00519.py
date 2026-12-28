# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/milestones/activate")
async def activate_milestones(request: Request):
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_milestones',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(record).split(',')))
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


@router.post("/milestones/activate/draft")
async def store_activate_milestones(request: Request):
    clause_sheet = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_milestones', clause_sheet))
    return JSONResponse({'saved': True}, status_code=200)
