# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import random
import string
from fastapi import Form
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


async def activate_teams(request: Request, field: str = Form('')):
    summary = field
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = '{}'.format(summary)
    slot_record = list(string.ascii_letters + string.digits)
    random.shuffle(slot_record)
    token = ''.join(slot_record[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
