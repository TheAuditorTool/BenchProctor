# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


async def cancel_campaigns(request: Request):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_campaigns',)) or {'value': ''})['value']
    extent_batch = {'value': '', 'mode': 'plain'} | {'value': item}
    data = extent_batch['value']
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True, "direction": requested}


async def store_cancel_campaigns(request: Request):
    entry = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_campaigns', entry))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/campaigns/cancel", cancel_campaigns, methods=["POST"])
router.add_api_route("/campaigns/cancel/draft", store_cancel_campaigns, methods=["POST"])
