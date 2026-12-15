# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def tally_payouts(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_payouts',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    os.system('echo ' + str(data))
    return {"updated": True}


async def store_tally_payouts(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_payouts', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/payouts/tally", tally_payouts, methods=["POST"])
router.add_api_route("/payouts/tally/draft", store_tally_payouts, methods=["POST"])
