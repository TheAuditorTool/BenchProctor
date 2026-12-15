# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def reassign_rentals(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_rentals',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return {"updated": True}


async def store_reassign_rentals(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_rentals', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/rentals/reassign", reassign_rentals, methods=["POST"])
router.add_api_route("/rentals/reassign/draft", store_reassign_rentals, methods=["POST"])
