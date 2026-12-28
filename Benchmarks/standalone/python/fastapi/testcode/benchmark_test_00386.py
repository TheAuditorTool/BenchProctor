# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/fleets/update", methods=["POST"])
async def update_fleets(request: Request):
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_fleets',)) or {'value': ''})['value']
    data = '%s' % (fragment,)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)


@router.api_route("/fleets/update/draft", methods=["POST"])
async def store_update_fleets(request: Request):
    remark_part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_fleets', remark_part))
    return JSONResponse({'saved': True}, status_code=200)
