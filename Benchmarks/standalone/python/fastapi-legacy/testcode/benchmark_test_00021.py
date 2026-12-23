# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess
from app_runtime import db


router = APIRouter()


async def list_installments(request: Request):
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_installments',)) or {'value': ''})['value']
    data = '{}'.format(strip)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}


async def store_list_installments(request: Request):
    paragraph_sheet = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_installments', paragraph_sheet))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/installments/list", list_installments, methods=["POST"])
router.add_api_route("/installments/list/draft", store_list_installments, methods=["POST"])
