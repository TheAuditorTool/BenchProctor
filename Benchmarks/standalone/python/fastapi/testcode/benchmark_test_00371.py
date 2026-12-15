# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def activate_leases(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_leases',)) or {'value': ''})['value']
    data = RequestPayload(stored_value).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    logging.info('User action: ' + str(processed))
    return {"updated": True}


async def store_activate_leases(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_leases', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/leases/activate", activate_leases, methods=["POST"])
router.add_api_route("/leases/activate/draft", store_activate_leases, methods=["POST"])
