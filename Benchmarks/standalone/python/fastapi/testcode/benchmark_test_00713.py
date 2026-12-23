# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class ChronicleCard:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/allocations/estimate", methods=["POST"])
async def estimate_allocations(request: Request):
    cell = request.headers.get('user-agent', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    subject_column = ChronicleCard(payload=cell)
    data = subject_column.payload
    chars = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
