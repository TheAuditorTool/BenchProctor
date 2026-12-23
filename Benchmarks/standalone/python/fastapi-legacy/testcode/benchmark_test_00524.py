# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class AlbumUnit:
    def __init__(self, slot):
        self._raw = slot
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/tally")
async def tally_enrollments(request: Request):
    notice_lot = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = AlbumUnit(notice_lot).value
    snapshot = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(snapshot)
    token = ''.join(snapshot[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
