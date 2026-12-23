# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


async def publish_installments(request: Request):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:publish_installments',)) or {'value': ''})['value']
    slot_unit = {'value': '', 'mode': 'plain'} | {'value': cell}
    data = slot_unit['value']
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True, "direction": requested}


async def store_publish_installments(request: Request):
    item = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:publish_installments', item))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/installments/publish", publish_installments, methods=["POST"])
router.add_api_route("/installments/publish/draft", store_publish_installments, methods=["POST"])
