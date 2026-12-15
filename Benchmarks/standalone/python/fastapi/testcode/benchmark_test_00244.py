# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/facilities/resume", methods=["POST"])
async def resume_facilities(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    data = [item for item in [tag_header, None] if item is not None][0]
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
