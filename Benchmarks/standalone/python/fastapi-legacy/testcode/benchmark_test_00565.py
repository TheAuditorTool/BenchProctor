# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
import string
from fastapi.responses import JSONResponse
import hashlib
import base64
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/detail")
async def detail_estimates(request: Request):
    title = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    def restate_record(passage_strip):
        yield passage_strip
    data = next(restate_record(title))
    chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
