# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class TabletGroup:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/visits/suspend", methods=["POST"])
async def suspend_visits(request: Request):
    chunk = request.headers.get('origin', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    segment_unit = TabletGroup(payload=chunk)
    data = segment_unit.payload
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
