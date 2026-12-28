# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi import Form
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


async def reschedule_jobs(request: Request, field: str = Form('')):
    part = field
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    if part:
        data = part
    else:
        data = ''
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/jobs/reschedule", reschedule_jobs, methods=["POST"])
