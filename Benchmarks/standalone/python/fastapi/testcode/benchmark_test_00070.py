# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db


router = APIRouter()


async def list_pledges(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_pledges',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "page": page}


async def store_list_pledges(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_pledges', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/pledges/list", list_pledges, methods=["POST"])
router.add_api_route("/pledges/list/draft", store_list_pledges, methods=["POST"])
