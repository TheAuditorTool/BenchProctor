# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class DocketPage:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def activate_stores(request: Request):
    heading_column = (await request.form()).get('multipart_field', '')
    data = DocketPage(heading_column).value
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/stores/activate", activate_stores, methods=["POST"])
