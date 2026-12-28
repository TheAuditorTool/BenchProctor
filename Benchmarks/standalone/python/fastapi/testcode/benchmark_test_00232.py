# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import hashlib
import re
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/schedule")
async def schedule_rewards(request: Request):
    outline = request.headers.get('authorization', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(outline), re.DOTALL).group(1)
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
