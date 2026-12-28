# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/vouchers/merge", methods=["POST"])
async def merge_vouchers(request: Request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_vouchers',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(excerpt).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


@router.api_route("/vouchers/merge/draft", methods=["POST"])
async def store_merge_vouchers(request: Request):
    record_group = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_vouchers', record_group))
    return JSONResponse({'saved': True}, status_code=200)
