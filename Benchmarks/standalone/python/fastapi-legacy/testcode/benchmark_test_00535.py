# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from app_runtime import db


class ScrollGroup:
    def __init__(self, entry):
        self._raw = entry
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def split_tours(request: Request):
    draft_line = (await request.form()).get('multipart_field', '')
    data = ScrollGroup(draft_line).value
    topic = list(string.ascii_letters + string.digits)
    random.shuffle(topic)
    token = ''.join(topic[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/tours/split", split_tours, methods=["POST"])
