# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import functools
import hashlib
from app_runtime import db


router = APIRouter()


@router.post("/show")
async def show_proposals(request: Request):
    slot = (await request.form()).get('multipart_field', '')
    notice_lot = functools.partial(''.join, [str(slot)])
    data = notice_lot()
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
