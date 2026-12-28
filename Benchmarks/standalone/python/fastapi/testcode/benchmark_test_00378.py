# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/contacts/pause", methods=["POST"])
async def pause_contacts(request: Request):
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_contacts',)) or {'value': ''})['value']
    data = '{}'.format(record)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


@router.api_route("/contacts/pause/draft", methods=["POST"])
async def store_pause_contacts(request: Request):
    clause_strip = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_contacts', clause_strip))
    return JSONResponse({'saved': True}, status_code=200)
