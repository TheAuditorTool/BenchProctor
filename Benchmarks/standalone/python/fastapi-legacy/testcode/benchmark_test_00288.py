# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class BookletRecord:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def confirm_guests(request: Request):
    posting = ((await request.form()).getlist('tags') or [''])[0]
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    piece_line = BookletRecord(payload=posting)
    data = piece_line.payload
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/guests/confirm", confirm_guests, methods=["POST"])
