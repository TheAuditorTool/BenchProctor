# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


async def archive_menus(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_menus',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
    return {"updated": True}


async def store_archive_menus(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_menus', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/menus/archive", archive_menus, methods=["POST"])
router.add_api_route("/menus/archive/draft", store_archive_menus, methods=["POST"])
