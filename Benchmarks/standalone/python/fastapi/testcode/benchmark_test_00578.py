# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db


class BookletStrip:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/price")
async def price_venues(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        request.session['bio'] = requested
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_venues',)) or {'value': ''})['value']
    data = BookletStrip(panel).value
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}


@router.post("/price/draft")
async def store_price_venues(request: Request):
    subject_strip = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_venues', subject_strip))
    return JSONResponse({'saved': True}, status_code=200)
