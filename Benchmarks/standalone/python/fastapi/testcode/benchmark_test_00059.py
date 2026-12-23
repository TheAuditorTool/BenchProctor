# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def submit_tasks(request: Request):
    piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_tasks',)) or {'value': ''})['value']
    data = '%s' % (piece,)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


async def store_submit_tasks(request: Request):
    card_record = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_tasks', card_record))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/tasks/submit", submit_tasks, methods=["POST"])
router.add_api_route("/tasks/submit/draft", store_submit_tasks, methods=["POST"])
