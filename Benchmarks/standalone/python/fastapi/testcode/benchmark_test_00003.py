# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/surveys/batch", methods=["POST"])
async def batch_surveys(request: Request):
    tile = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_surveys',)) or {'value': ''})['value']
    fragment_row = {'value': '', 'mode': 'plain'} | {'value': tile}
    data = fragment_row['value']
    documents = [column for column in yaml.safe_load_all(str(data))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


@router.api_route("/surveys/batch/draft", methods=["POST"])
async def store_batch_surveys(request: Request):
    note = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_surveys', note))
    return JSONResponse({'saved': True}, status_code=200)
