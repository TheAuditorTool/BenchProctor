# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/split")
async def split_rentals(request: Request):
    snapshot = getattr((await request.form()).get('upload'), 'filename', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = '%s' % (snapshot,)
    note_record = list(string.ascii_letters + string.digits)
    random.shuffle(note_record)
    token = ''.join(note_record[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
