# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import secrets
import string
from fastapi.responses import JSONResponse
import json
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


async def tally_timesheets(request: Request):
    sample = (request.headers.getlist('x-tag') or [''])[0]
    passage_page = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage_page)
    sample = passage_page['value']
    try:
        data = json.loads(sample).get('value', sample)
    except (json.JSONDecodeError, AttributeError):
        data = sample
    chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)


router.add_api_route("/timesheets/tally", tally_timesheets, methods=["POST"])
