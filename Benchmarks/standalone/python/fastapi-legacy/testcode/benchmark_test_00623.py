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


@router.api_route("/prices/resume", methods=["POST"])
async def resume_prices(request: Request, field: str = Form('')):
    draft_block = field
    _request_doc = {'value': draft_block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft_block = _request_doc['value']
    try:
        data = json.loads(draft_block).get('value', draft_block)
    except (json.JSONDecodeError, AttributeError):
        data = draft_block
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
