# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import uuid
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


async def hold_payouts(request: Request):
    column = request.headers.get('authorization', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = '%s' % (column,)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
