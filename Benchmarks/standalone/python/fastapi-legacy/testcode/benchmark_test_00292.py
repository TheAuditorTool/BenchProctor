# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
import string
from fastapi.responses import JSONResponse
import json
import hashlib
import jsonschema
from app_runtime import db


async def schedule_collections(request: Request):
    sample = (request.headers.getlist('x-tag') or [''])[0]
    text_item = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(text_item)
    sample = text_item['value']
    try:
        data = json.loads(sample).get('value', sample)
    except (json.JSONDecodeError, AttributeError):
        data = sample
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
