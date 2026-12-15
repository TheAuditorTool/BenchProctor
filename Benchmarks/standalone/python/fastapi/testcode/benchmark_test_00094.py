# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/subscriptions/plan")
async def plan_subscriptions(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = '{}'.format(xml_value)
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
