# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi import Form
from fastapi.responses import JSONResponse
import json
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_payments(request: Request, field: str = Form('')):
    sentence = field
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    try:
        data = json.loads(sentence).get('value', sentence)
    except (json.JSONDecodeError, AttributeError):
        data = sentence
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
