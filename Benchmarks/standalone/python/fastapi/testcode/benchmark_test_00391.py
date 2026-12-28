# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/campaigns/settle", methods=["POST"])
async def settle_campaigns(request: Request):
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_campaigns',)) or {'value': ''})['value']
    extent_item = 'json' if str(fragment).lstrip().startswith('{') else 'text'
    match extent_item:
        case 'json':
            data = str(fragment).strip()
        case _:
            data = str(fragment)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


@router.api_route("/campaigns/settle/draft", methods=["POST"])
async def store_settle_campaigns(request: Request):
    extent = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_campaigns', extent))
    return JSONResponse({'saved': True}, status_code=200)
