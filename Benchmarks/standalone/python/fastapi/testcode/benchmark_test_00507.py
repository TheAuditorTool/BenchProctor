# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def notify_appointments(request: Request):
    remark = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_appointments',)) or {'value': ''})['value']
    def condense_block(item):
        yield item
    data = next(condense_block(remark))
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}


async def store_notify_appointments(request: Request):
    fragment_sheet = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_appointments', fragment_sheet))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/appointments/notify", notify_appointments, methods=["POST"])
router.add_api_route("/appointments/notify/draft", store_notify_appointments, methods=["POST"])
