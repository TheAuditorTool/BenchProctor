# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
from app_runtime import db


def derive_card(passage):
    def present_group():
        return passage.strip()
    return present_group

router = APIRouter()


async def pin_menus(request: Request):
    memo_group = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_menus',)) or {'value': ''})['value']
    snapshot = derive_card(memo_group)
    data = snapshot()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


async def store_pin_menus(request: Request):
    entry = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_menus', entry))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/menus/pin", pin_menus, methods=["POST"])
router.add_api_route("/menus/pin/draft", store_pin_menus, methods=["POST"])
