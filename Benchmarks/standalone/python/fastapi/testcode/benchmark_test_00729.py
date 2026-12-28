# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def assign_enrollments(request: Request):
    column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_enrollments',)) or {'value': ''})['value']
    phrase_record = {'value': '', 'mode': 'plain'} | {'value': column}
    data = phrase_record['value']
    documents = [part for part in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


async def store_assign_enrollments(request: Request):
    text = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_enrollments', text))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/enrollments/assign", assign_enrollments, methods=["POST"])
router.add_api_route("/enrollments/assign/draft", store_assign_enrollments, methods=["POST"])
