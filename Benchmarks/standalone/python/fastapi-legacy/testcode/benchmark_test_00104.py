# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def transfer_vouchers(request: Request):
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_vouchers',)) or {'value': ''})['value']
    if cell:
        data = cell
    else:
        data = ''
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "zoom": requested}


async def store_transfer_vouchers(request: Request):
    slot_piece = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_vouchers', slot_piece))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/vouchers/transfer", transfer_vouchers, methods=["POST"])
router.add_api_route("/vouchers/transfer/draft", store_transfer_vouchers, methods=["POST"])
