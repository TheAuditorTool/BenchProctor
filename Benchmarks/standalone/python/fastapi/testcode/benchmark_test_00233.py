# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/trainings/close", methods=["POST"])
async def close_trainings(request: Request):
    notice = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_trainings',)) or {'value': ''})['value']
    data = '{}'.format(notice)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


@router.api_route("/trainings/close/draft", methods=["POST"])
async def store_close_trainings(request: Request):
    posting_part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_trainings', posting_part))
    return JSONResponse({'saved': True}, status_code=200)
