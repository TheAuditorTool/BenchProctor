# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
import string
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class ChroniclePage:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def publish_coupons(request: Request):
    section = request.headers.get('origin', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    heading_stack = ChroniclePage(payload=section)
    data = heading_stack.payload
    chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/coupons/publish", publish_coupons, methods=["POST"])
