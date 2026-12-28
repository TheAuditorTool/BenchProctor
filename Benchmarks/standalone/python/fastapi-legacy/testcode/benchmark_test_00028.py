# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
import base64
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def reopen_articles(request: Request):
    part = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    def present_unit(paragraph_strip):
        yield paragraph_strip
    data = next(present_unit(part))
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/articles/reopen", reopen_articles, methods=["POST"])
