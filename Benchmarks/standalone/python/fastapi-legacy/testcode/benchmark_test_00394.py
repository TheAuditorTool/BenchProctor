# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/facilities/resume", methods=["POST"])
async def resume_facilities(request: Request):
    listing = request.headers.get('x-forwarded-host', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    topic_card = {'value': '', 'mode': 'plain'} | {'value': listing}
    data = topic_card['value']
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
