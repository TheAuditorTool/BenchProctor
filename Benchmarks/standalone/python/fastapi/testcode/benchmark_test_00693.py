# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/rosters/reserve", methods=["POST"])
async def reserve_rosters(request: Request):
    summary = request.headers.get('origin', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    match {'value': summary}:
        case {'value': data}:
            pass
    part_slip = list(string.ascii_letters + string.digits)
    random.shuffle(part_slip)
    token = ''.join(part_slip[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
