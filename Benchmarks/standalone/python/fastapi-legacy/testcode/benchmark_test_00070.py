# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def price_transfers(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_transfers',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return {"updated": True, "page": page}


async def store_price_transfers(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_transfers', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/transfers/price", price_transfers, methods=["POST"])
router.add_api_route("/transfers/price/draft", store_price_transfers, methods=["POST"])
